import { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { API_BASE, api, mediaSrc } from './api';
import { ContentContext as Context, sentenceCase, staticContent, useSection } from './contentContext';
import {
  isStaticContentSource,
  mediaAltFor,
  parseStaticSnapshot,
  staticPostPage,
  staticSnapshotUrl
} from './staticSnapshot';

async function fetchJson(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Request failed with HTTP ${response.status}`);
    return await response.json();
  } finally {
    window.clearTimeout(timeout);
  }
}

function sentenceCaseHtmlHeadings(markup) {
  return String(markup || '').replace(/<(h[1-6])\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi, (_, tag, attributes, content) => {
    const text = content.replace(/(<[^>]+>|[^<]+)/g, part => part.startsWith('<') ? part : sentenceCase(part));
    return `<${tag}${attributes}>${text}</${tag}>`;
  });
}

function validLiveSite(site) {
  if (!site || typeof site.sections !== 'object' || !Array.isArray(site.journey)) return false;
  const expectedSections = Object.keys(staticContent.sections);
  if (!expectedSections.every(key => {
    const section = site.sections[key];
    return section &&
      section.en && typeof section.en === 'object' &&
      section.hi && typeof section.hi === 'object' &&
      Object.keys(staticContent.sections[key].en).every(field =>
        typeof section.en[field] === 'string' && typeof section.hi[field] === 'string'
      );
  })) return false;
  return site.journey.every(entry =>
    entry &&
    typeof entry.year === 'string' &&
    typeof entry.title === 'string' &&
    typeof entry.text === 'string' &&
    Number.isInteger(entry.order) &&
    ['en', 'hi'].includes(entry.locale)
  );
}

function sectionImagePaths(content) {
  return Object.fromEntries(Object.entries(content.sections).map(([key, section]) => [
    key,
    section
  ]));
}

export function SectionBoundary({
  name,
  children
}) {
  const context = useContext(Context);
  return context?.sections[name] ? children : <p className="page-wrap py-10">This section is not currently published.</p>;
}

export function PublicCMS({
  children
}) {
  const [locale] = useState('en');
  const [content, setContent] = useState(staticContent);
  const [snapshot, setSnapshot] = useState(null);
  const [snapshotReady, setSnapshotReady] = useState(false);

  useEffect(() => {
    let active = true;
    let reportedSnapshotError = false;
    let currentSnapshot = null;

    const loadSnapshot = async () => {
      try {
        const value = await fetchJson(staticSnapshotUrl(), {
          cache: 'no-store'
        }, 4000);
        const data = parseStaticSnapshot(value);
        if (!active) return;
        currentSnapshot = data;
        setSnapshot(data);
        setContent(current => ({
          sections: {
            ...current.sections,
            ...sectionImagePaths(data)
          },
          journey: data.journey
        }));
      } catch (error) {
        if (active && !reportedSnapshotError) {
          console.warn('The published static snapshot is unavailable; bundled defaults remain in use.', error);
          reportedSnapshotError = true;
        }
      } finally {
        if (active) setSnapshotReady(true);
      }
    };

    const refreshLiveSite = async () => {
      try {
        const site = await fetchJson(`${API_BASE}/api/public/site`, {
          cache: 'no-store'
        });
        if (!validLiveSite(site)) throw new Error('CMS returned incomplete published site content');
        if (currentSnapshot?.journey.length && !site.journey.length) {
          throw new Error('CMS returned no published journey entries while the static snapshot contains them');
        }
        if (active) {
          setContent(current => ({
            sections: {
              ...current.sections,
              ...site.sections
            },
            journey: site.journey
          }));
        }
      } catch (error) {
        if (active) console.warn('Live CMS content is unavailable; the last static snapshot remains in use.', error);
      }
    };

    loadSnapshot();
    if (!isStaticContentSource) {
      refreshLiveSite();
      const refreshInterval = window.setInterval(refreshLiveSite, 15000);
      window.addEventListener('focus', refreshLiveSite);
      return () => {
        active = false;
        window.clearInterval(refreshInterval);
        window.removeEventListener('focus', refreshLiveSite);
      };
    }

    return () => {
      active = false;
    };
  }, []);

  return <Context.Provider value={{
    ...content,
    locale,
    posts: snapshot?.posts || [],
    media: snapshot?.media || {},
    snapshotReady,
    staticSource: isStaticContentSource
  }}>{children}</Context.Provider>;
}

export function PostList({
  type,
  category,
  tag,
  limit = 6,
  title = 'Latest articles',
  fallbackItems = [],
  layout = 'grid',
  outbound = false,
  imageLightbox = false,
  hideWhenEmpty = false,
  searchable = true,
  emptyMessage,
  hideTitle = false,
  compactTop = false
}) {
  const context = useContext(Context);
  const { pathname } = useLocation();
  const educationCopy = useSection('EducationPage');
  const visionCopy = useSection('vision2047');
  const nationBuildingCopy = useSection('Nationbuildingpage');
  const customHeading = pathname === '/education'
    ? [educationCopy('f48'), educationCopy('f49')]
    : pathname === '/vision-2047'
      ? [visionCopy('f33'), visionCopy('f34')]
      : pathname === '/nation-building'
        ? [nationBuildingCopy('f30'), nationBuildingCopy('f31')]
        : null;
  const heading = customHeading?.[0] || (!hideTitle ? sentenceCase(title) : '');
  const headingDescription = customHeading?.[1] || '';
  const locale = context?.locale || 'en';
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [liveResult, setLiveResult] = useState(null);
  const [liveError, setLiveError] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [activeImagePage, setActiveImagePage] = useState(0);
  useEffect(() => {
    if (!activeImage) return undefined;
    const totalPages = activeImage.pages?.length || 1;
    const handleKey = event => {
      if (event.key === 'Escape') setActiveImage(null);
      if (totalPages > 1 && event.key === 'ArrowRight') {
        setActiveImagePage(current => Math.min(totalPages - 1, current + 1));
      }
      if (totalPages > 1 && event.key === 'ArrowLeft') {
        setActiveImagePage(current => Math.max(0, current - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeImage]);
  const staticResult = staticPostPage(context?.posts || [], {
    type,
    category,
    tag,
    locale,
    search,
    page,
    limit
  });
  const queryKey = JSON.stringify([type, category, tag, locale, search, page, limit]);

  useEffect(() => {
    setLiveResult(null);
    setLiveError(false);
    if (isStaticContentSource) return undefined;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      locale
    });
    if (type) params.set('type', type);
    if (category) params.set('category', category);
    if (tag) params.set('tag', tag);
    if (search.trim()) params.set('q', search.trim());

    fetch(`${API_BASE}/api/public/posts?${params}`, {
      cache: 'no-store',
      signal: controller.signal
    }).then(async response => {
      if (!response.ok) throw new Error(`CMS returned HTTP ${response.status}`);
      return response.json();
    }).then(data => {
      if (!data || !Array.isArray(data.items) || !Number.isInteger(data.total) ||
          !Number.isInteger(data.page) || !Number.isInteger(data.limit) ||
          data.items.some(post => !post || typeof post.slug !== 'string' || typeof post.title !== 'string')) {
        throw new Error('CMS returned incomplete post data');
      }
      if ((data.total === 0 || data.total < staticResult.total) && staticResult.total > 0) {
        throw new Error('CMS returned fewer published posts than the static snapshot');
      }
      setLiveResult({
        key: queryKey,
        data
      });
    }).catch(() => {
      if (!controller.signal.aborted) setLiveError(true);
      else setLiveError(true);
    }).finally(() => window.clearTimeout(timeout));

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [category, limit, locale, page, queryKey, search, staticResult.total, tag, type]);

  const livePage = liveResult?.key === queryKey ? liveResult.data : null;
  const fallbackStart = (page - 1) * limit;
  const result = livePage?.items?.length || staticResult.items.length
    ? livePage || staticResult
    : !search.trim() && fallbackItems.length
      ? {
          ...staticResult,
          items: fallbackItems.slice(fallbackStart, fallbackStart + limit),
          total: fallbackItems.length,
          page,
          limit
        }
      : livePage || staticResult;
  const usingSnapshot = !livePage && staticResult.total > 0;
  const waitingForSnapshot = !livePage && !context?.snapshotReady;
  const hasResults = result.items.length > 0;
  if (hideWhenEmpty && !hasResults) return null;
  const openLightbox = post => {
    setActiveImagePage(0);
    setActiveImage(post);
  };
  const renderCard = post => {
    const coverAlt = mediaAltFor(post.cover, context?.media) || post.alt || '';
    const pageCount = post.pages?.length || 0;
    const hasSocialLinks = outbound && Array.isArray(post.socialLinks) && post.socialLinks.length > 0;
    const cardBody = <div className="flex flex-1 flex-col p-5">
      {outbound && (post.publication || post.date) && <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
        {post.publication}{post.publication && post.date ? ' · ' : ''}{post.date}
      </p>}
      <h3 className={`post-card-title ${imageLightbox ? 'line-clamp-none' : ''} text-lg font-bold text-[#f05d25]`}>{sentenceCase(post.title)}</h3>
      {post.excerpt && <p className="post-card-excerpt mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>}
      {!imageLightbox && <span className="mt-auto pt-4 text-sm font-bold text-[#f05d25]">{outbound ? 'Read original coverage' : 'Read more'} <span aria-hidden="true">→</span></span>}
      {imageLightbox && post.pdfUrl && <a href={post.pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 text-sm font-bold text-[#f05d25] hover:underline">Open PDF <span aria-hidden="true">↗</span></a>}
    </div>;
    const coverNode = post.cover && (imageLightbox ? <button type="button" onClick={() => openLightbox(post)} aria-label={`Enlarge ${sentenceCase(post.title)}`} className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-50 p-2 text-left">
      <img src={mediaSrc(post.cover)} alt={coverAlt} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]" />
      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white">{pageCount > 1 ? `View ${pageCount} pages` : 'View image'}</span>
    </button> : <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
      <img src={mediaSrc(post.cover)} alt={coverAlt} loading="lazy" className="h-full w-full object-cover" />
    </div>);
    if (outbound && hasSocialLinks) {
      return <article key={post.id || post.slug} className={`flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 ${layout === 'rail' ? 'w-[min(82vw,340px)] shrink-0 snap-start' : ''}`}>
        {post.sourceUrl
          ? <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex flex-1 flex-col">{coverNode}{cardBody}</a>
          : <>{coverNode}{cardBody}</>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs font-semibold text-slate-600">
          {post.socialLinks.map(social => <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#f05d25] hover:underline">{social.label}</a>)}
        </div>
      </article>;
    }
    const card = <article className={`flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ${layout === 'rail' ? 'w-[min(82vw,340px)] shrink-0 snap-start' : ''}`}>
      {coverNode}
      {cardBody}
    </article>;
    if (imageLightbox) return <div key={post.id || post.slug} className="h-full">{card}</div>;
    if (outbound) return post.sourceUrl
      ? <a key={post.id || post.slug} href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="block h-full transition hover:-translate-y-0.5">{card}</a>
      : <div key={post.id || post.slug} className="h-full">{card}</div>;
    return <Link key={post.id || post.slug} to={`/posts/${post.slug}`} className="block h-full transition hover:-translate-y-0.5">{card}</Link>;
  };

  return <section className={`section-space bg-white ${compactTop ? 'post-list-compact-top' : ''}`}>
    <div className="page-wrap">
      {(searchable || heading) && <div className={heading ? 'mb-8 grid gap-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:grid-cols-[minmax(0,1fr)_20rem] sm:items-center sm:gap-8 sm:p-7' : 'mb-6 flex justify-end border-b border-slate-200 pb-5'}>
        {heading && <div className="min-w-0 border-l-4 border-[#ff6422] pl-4">
          <h2 className="section-title mb-0 text-left text-3xl text-[#10283d] sm:text-4xl">{heading}</h2>
          {headingDescription && <p className="mt-3 leading-relaxed text-slate-600">{headingDescription}</p>}
        </div>}
        {searchable && <label className={`grid w-full gap-2 text-sm font-semibold text-slate-700 ${heading ? '' : 'sm:max-w-xs'}`}>Search / खोजें
          <span className="relative block">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input type="search" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm font-normal shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#ff6422] focus:ring-4 focus:ring-orange-100" value={search} onChange={event => {
              setSearch(event.target.value);
              setPage(1);
            }} />
          </span>
        </label>}
      </div>}
      {usingSnapshot && liveError && !isStaticContentSource && <p role="status" className="mb-4 text-sm text-slate-600">Showing the latest exported content while the live CMS is unavailable.</p>}
      {waitingForSnapshot && !hasResults ? <p role="status" className="text-slate-600">Loading published articles…</p> : hasResults ? <>
        <div
          className={layout === 'rail'
            ? 'overflow-x-auto snap-x snap-mandatory [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6422]'
            : layout === 'verticalRail'
              ? 'grid max-h-[min(75vh,760px)] min-w-0 grid-cols-1 gap-5 overflow-y-auto overflow-x-hidden overscroll-contain pr-2 [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6422] sm:grid-cols-2'
              : 'grid gap-6 md:grid-cols-2 xl:grid-cols-3'}
          {...(['rail', 'verticalRail'].includes(layout) ? { role: 'region', 'aria-label': `${heading || title} ${layout === 'rail' ? 'horizontal' : 'vertical'} scroller`, tabIndex: 0 } : {})}
        >
          {layout === 'rail'
            ? <div className="flex w-max min-w-full justify-center gap-5 pb-4">{result.items.map(renderCard)}</div>
            : result.items.map(renderCard)}
        </div>
        {result.total > result.limit && <div className="mt-8 flex items-center justify-center gap-5">
          <button type="button" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#ff6422] hover:text-[#ff6422] disabled:cursor-not-allowed disabled:opacity-40" disabled={page <= 1} onClick={() => setPage(value => value - 1)}>Previous</button>
          <span className="text-sm font-semibold text-slate-600">{page} / {Math.max(1, Math.ceil(result.total / result.limit))}</span>
          <button type="button" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#ff6422] hover:text-[#ff6422] disabled:cursor-not-allowed disabled:opacity-40" disabled={page * result.limit >= result.total} onClick={() => setPage(value => value + 1)}>Next</button>
        </div>}
      </> : <p role="status" className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-8 text-center text-slate-600">{liveError && type !== 'news' && !context?.posts?.length && !isStaticContentSource ? 'Published articles are temporarily unavailable, and no static snapshot is available.' : emptyMessage || 'No published articles are available yet.'}</p>}
      {activeImage && (() => {
        const pages = activeImage.pages?.length ? activeImage.pages : [activeImage.cover];
        const safePage = Math.min(activeImagePage, pages.length - 1);
        const currentSrc = pages[safePage];
        return <div role="dialog" aria-modal="true" aria-label={activeImage.title} onClick={event => event.target === event.currentTarget && setActiveImage(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4">
          <div className="relative flex max-h-[95vh] max-w-6xl flex-col rounded-xl bg-white p-3 shadow-2xl">
            <button type="button" onClick={() => setActiveImage(null)} aria-label="Close enlarged image" className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-2xl text-white hover:bg-black">×</button>
            <img src={mediaSrc(currentSrc)} alt={pages.length > 1 ? `${activeImage.alt || activeImage.title} — Page ${safePage + 1} of ${pages.length}` : (mediaAltFor(activeImage.cover, context?.media) || activeImage.alt || '')} className="max-h-[78vh] max-w-full rounded-lg object-contain" />
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#10283d]">{sentenceCase(activeImage.title)}</p>
                {activeImage.excerpt && <p className="mt-1 text-xs text-slate-600">{activeImage.excerpt}</p>}
              </div>
              <div className="flex items-center gap-2">
                {pages.length > 1 && <>
                  <button type="button" disabled={safePage <= 0} onClick={() => setActiveImagePage(value => Math.max(0, value - 1))} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#ff6422] hover:text-[#ff6422] disabled:opacity-40">← Prev</button>
                  <span className="text-xs font-semibold text-slate-600">Page {safePage + 1} / {pages.length}</span>
                  <button type="button" disabled={safePage >= pages.length - 1} onClick={() => setActiveImagePage(value => Math.min(pages.length - 1, value + 1))} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#ff6422] hover:text-[#ff6422] disabled:opacity-40">Next →</button>
                </>}
                {activeImage.pdfUrl && <a href={activeImage.pdfUrl} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#ff6422] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#e45318]">Open PDF ↗</a>}
              </div>
            </div>
          </div>
        </div>;
      })()}
    </div>
  </section>;
}

export function PostDetail({
  preview = false
}) {
  const {
    slug,
    id
  } = useParams();
  const context = useContext(Context);
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setPost(null);
    setError('');

    if (!preview) {
      const published = context?.posts.find(entry => entry.slug === slug);
      if (published) setPost(published);

      if (isStaticContentSource) {
        if (context?.snapshotReady && !published) {
          setError('This published article is not in the current static export.');
        }
        return () => {
          active = false;
        };
      }

    }

    if (preview) {
      api(`/manage/content/${id}`).then(document => {
        if (active) setPost(document.draft);
      }).catch(requestError => {
        if (active) setError(requestError.message || 'The article could not be loaded.');
      });
      return () => {
        active = false;
      };
    }

    fetchJson(`${API_BASE}/api/public/posts/${encodeURIComponent(slug)}`, {
        cache: 'no-store'
      }).then(data => {
        if (active) {
          setPost(data);
          setError('');
        }
      }).catch(requestError => {
        if (active && !context?.posts.some(entry => entry.slug === slug) && context?.snapshotReady) {
          setError(requestError.message || 'The article could not be loaded.');
        }
    });

    return () => {
      active = false;
    };
  }, [context?.posts, context?.snapshotReady, id, preview, slug]);

  useEffect(() => {
    if (!post || preview) return undefined;
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute('content');
    document.title = sentenceCase(post.seoTitle || post.title || previousTitle);
    if (description && post.seoDescription) description.setAttribute('content', post.seoDescription);
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== null) description.setAttribute('content', previousDescription);
    };
  }, [post, preview]);

  if (error) return <main className="page-wrap py-20"><p role="alert">{error}</p></main>;
  if (!post) return <main className="page-wrap py-20"><p role="status">Loading article…</p></main>;

  const heroImage = post.cover ? mediaSrc(post.cover) : staticContent.sections.Hero.en.f1;

  return <main>
    <section className="page-hero relative isolate flex min-h-[280px] overflow-hidden bg-[#10283d] sm:min-h-[360px]">
      <img src={heroImage} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10283d]/90 via-[#10283d]/60 to-[#10283d]/20" />
      <div className="page-wrap flex w-full flex-col justify-end py-8 sm:py-10">
        <Link to="/blogs" className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15">← All blogs</Link>
        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">{sentenceCase(post.title)}</h1>
      </div>
    </section>

    <div className="page-wrap py-8 sm:py-12">
      <article className="mx-auto max-w-4xl">
        {post.videoUrl && <div className="mb-8 aspect-video overflow-hidden rounded-2xl bg-black shadow-lg"><iframe src={post.videoUrl} title={post.title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}
        {post.cover && !post.videoUrl && <img className="mb-8 max-h-[36rem] w-full rounded-2xl object-cover shadow-md" src={mediaSrc(post.cover)} alt={mediaAltFor(post.cover, context?.media)} />}
        <div className="post-body mx-auto max-w-3xl leading-8" dangerouslySetInnerHTML={{
          __html: sentenceCaseHtmlHeadings(isStaticContentSource ? post.body : post.body.replace(/(["'(])\/api\/media\//g, `$1${API_BASE}/api/media/`))
        }} />
      </article>
    </div>

    {post.type === 'article' && <PostList type="article" tag="Viksit Bharat" title="Related reading" limit={3} searchable={false} emptyMessage="No related articles are available yet." />}
  </main>;
}
