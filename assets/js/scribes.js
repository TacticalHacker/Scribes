/*
 * Scribes: shared library code for the library page and the reader.
 *
 * Every work lives in works/<slug>/work.js and calls Scribes.work({...}).
 * A work has a `format`:
 *   'manga': pages → panels → bubbles / sfx (see works/_kit-manga)
 *   'story': a short story, prose `chapters` (usually one)
 *   'novel': prose in several `chapters`
 *   'post':  a blog post, one prose `body`
 *
 * Classic <script> loading is used on purpose, so the site also works when
 * opened straight from disk (file://), where fetch() and ES modules are blocked.
 */
(function () {
  'use strict';

  const Scribes = (window.Scribes = window.Scribes || {});
  const works = {};
  let catalog = [];

  // Format is the colour of the band (see DESIGN.md). Order = library order.
  const FORMATS = {
    manga: { label: 'Manga', plural: 'Manga' },
    story: { label: 'Short story', plural: 'Stories' },
    novel: { label: 'Novel', plural: 'Novels' },
    post: { label: 'Post', plural: 'Posts' },
  };
  Scribes.FORMATS = FORMATS;

  /* ---------- registry & loading ---------- */

  Scribes.work = function (def) {
    if (!def || !def.slug) throw new Error('Scribes.work() needs a slug');
    if (!FORMATS[def.format]) {
      console.warn('[scribes] ' + def.slug + ': unknown format "' + def.format + '", treating as manga');
      def.format = 'manga';
    }
    if (def.format === 'manga') def.pages = def.pages || [];
    else if (def.format === 'post') def.chapters = [{ title: '', text: def.body || '' }];
    else def.chapters = def.chapters || [];
    works[def.slug] = def;
    return def;
  };
  Scribes.story = Scribes.work; // early name, kept so old files still load

  Scribes.catalog = function (slugs) { catalog = slugs.slice(); };

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }

  // Errors carry a reader-facing message; the technical one goes to the console.
  function readerError(message, detail) {
    if (detail) console.error('[scribes] ' + detail);
    const err = new Error(message);
    err.forReaders = true;
    return err;
  }

  Scribes.loadCatalog = function () {
    if (catalog.length) return Promise.resolve(catalog.slice());
    return loadScript('works/catalog.js').then(
      function () { return catalog.slice(); },
      function (e) { throw readerError('The library could not be opened.', e.message); }
    );
  };

  Scribes.loadWork = function (slug) {
    if (!/^[a-z0-9_-]+$/i.test(slug || '')) {
      return Promise.reject(readerError("We couldn't find that work.", 'invalid slug: ' + slug));
    }
    if (works[slug]) return Promise.resolve(works[slug]);
    return loadScript('works/' + slug + '/work.js').then(
      function () {
        if (!works[slug]) throw readerError("We couldn't find that work.", 'works/' + slug + '/work.js did not call Scribes.work() with slug "' + slug + '"');
        return works[slug];
      },
      function (e) { throw readerError("We couldn't find that work.", e.message); }
    );
  };
  Scribes.loadStory = Scribes.loadWork;

  /* ---------- facts about a work ---------- */

  function words(text) { return (String(text || '').match(/\S+/g) || []).length; }

  Scribes.stats = function (work) {
    if (work.format === 'manga') {
      let panels = 0, drawn = 0;
      work.pages.forEach(function (pg) {
        (pg.panels || []).forEach(function (p) { panels += 1; if (p.art) drawn += 1; });
      });
      return { pages: work.pages.length, panels: panels, drawn: drawn };
    }
    const count = work.chapters.reduce(function (n, c) { return n + words(c.text); }, 0);
    return { chapters: work.chapters.length, words: count, minutes: Math.max(1, Math.round(count / 230)) };
  };

  // Non-breaking spaces keep a count with its unit when a ticket wraps.
  function plural(n, one, many) { return n + '\u00a0' + (n === 1 ? one : many); }

  Scribes.lengthLabel = function (work) {
    const s = Scribes.stats(work);
    if (work.format === 'manga') return plural(s.pages, 'page', 'pages');
    if (work.format === 'novel') return plural(s.chapters, 'chapter', 'chapters');
    return s.minutes + '\u00a0min\u00a0read';
  };

  Scribes.statusLabel = function (work) {
    if (work.format === 'post') return work.published ? Scribes.formatDate(work.published) : '';
    if (work.status === 'complete') return 'Complete';
    if (work.format === 'manga' && Scribes.stats(work).drawn === 0) return 'Storyboard';
    return 'Ongoing';
  };

  // The ticket: the same facts, in the same order, everywhere a work appears.
  Scribes.ticket = function (work) {
    return [FORMATS[work.format].label, work.writer, Scribes.lengthLabel(work), Scribes.statusLabel(work)]
      .filter(Boolean);
  };

  Scribes.formatDate = function (iso) {
    const d = new Date(iso + 'T12:00:00');
    if (isNaN(d)) return '';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  Scribes.byNewest = function (list) {
    return list.slice().sort(function (a, b) {
      return String(b.published || '').localeCompare(String(a.published || ''));
    });
  };

  /* ---------- tiny DOM helpers ---------- */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  Scribes.el = el;

  Scribes.ticketNode = function (work, className) {
    // Two fixed lines, so no separator is ever stranded by a wrap:
    // format · writer / length · status
    const p = el('p', 'ticket' + (className ? ' ' + className : ''));
    const facts = Scribes.ticket(work);
    const who = [facts[0]].concat(work.writer ? [work.writer] : []);
    const rest = facts.slice(who.length);
    [who, rest].forEach(function (group, gi) {
      if (!group.length) return;
      const line = el('span', 'ticket__line');
      group.forEach(function (fact, i) {
        line.appendChild(el('span', 'ticket__fact' + (gi === 0 && i === 0 ? ' ticket__format' : ''), fact));
      });
      p.appendChild(line);
    });
    return p;
  };

  // A work's subtitle (often the title in its original language), tagged with
  // its language so the right typeface and pronunciation apply.
  Scribes.subtitle = function (work, tag, cls) {
    if (!work.subtitle) return null;
    const s = el(tag || 'span', cls || 'title-sub', work.subtitle);
    if (work.subtitleLang) s.lang = work.subtitleLang;
    return s;
  };

  // A three-band paperback cover. The title inside is real text (headingTag).
  Scribes.cover = function (work, opts) {
    opts = opts || {};
    const cover = el('div', 'cover');
    cover.dataset.format = work.format;
    if (opts.size) cover.classList.add('cover--' + opts.size);

    const top = el('div', 'cover__band cover__band--top');
    top.appendChild(el('span', 'cover__format', FORMATS[work.format].label));
    cover.appendChild(top);

    const mid = el('div', 'cover__title-band');
    const h = el(opts.headingTag || 'h3', 'cover__title', work.title);
    mid.appendChild(h);
    const coverSub = Scribes.subtitle(work, 'p', 'cover__subtitle');
    if (coverSub) mid.appendChild(coverSub);
    if (work.writer) mid.appendChild(el('p', 'cover__writer', work.writer));
    cover.appendChild(mid);

    const bottom = el('div', 'cover__band cover__band--bottom');
    const mark = el('span', 'cover__mark');
    mark.setAttribute('aria-hidden', 'true');
    const pal = work.palette || [];
    if (pal[0]) mark.style.setProperty('--m1', pal[0]);
    if (pal[1]) mark.style.setProperty('--m2', pal[1]);
    bottom.appendChild(mark);
    cover.appendChild(bottom);
    return cover;
  };

  /* ---------- prose: a small, safe Markdown subset ----------
     Blocks:  # Heading, ## Subheading, > quote, - list, *** (scene break),
              blank-line separated paragraphs.
     Inline:  **bold**, *italic* or _italic_, [text](url).
     Text is never parsed as HTML. */

  function inline(text, parent) {
    const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(_([^_]+)_)|(\[([^\]]+)\]\(([^)\s]+)\))/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      if (m[2]) parent.appendChild(el('strong', null, m[2]));
      else if (m[4] || m[6]) parent.appendChild(el('em', null, m[4] || m[6]));
      else if (m[8]) {
        const url = m[9];
        if (/^(https?:|mailto:|#|\.{0,2}\/|[a-z0-9_-]+\.html)/i.test(url)) {
          const a = el('a', null, m[8]);
          a.href = url;
          if (/^https?:/i.test(url)) a.rel = 'noopener';
          parent.appendChild(a);
        } else parent.appendChild(document.createTextNode(m[8]));
      }
      last = re.lastIndex;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  Scribes.renderMarkdown = function (src, mount) {
    const blocks = String(src || '').replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/);
    blocks.forEach(function (block) {
      const lines = block.split('\n');
      const first = lines[0].trim();
      if (/^(\*\s*){3,}$|^(-\s*){3,}$/.test(first)) {
        const hr = el('hr', 'scene-break');
        hr.setAttribute('aria-label', 'Scene break');
        mount.appendChild(hr);
      } else if (/^##\s+/.test(first)) {
        const h = el('h3'); inline(first.replace(/^##\s+/, ''), h); mount.appendChild(h);
      } else if (/^#\s+/.test(first)) {
        const h = el('h2'); inline(first.replace(/^#\s+/, ''), h); mount.appendChild(h);
      } else if (lines.every(function (l) { return /^\s*>/.test(l); })) {
        const q = el('blockquote');
        const p = el('p');
        inline(lines.map(function (l) { return l.replace(/^\s*>\s?/, ''); }).join(' '), p);
        q.appendChild(p);
        mount.appendChild(q);
      } else if (lines.every(function (l) { return /^\s*[-*]\s+/.test(l); })) {
        const ul = el('ul');
        lines.forEach(function (l) { const li = el('li'); inline(l.replace(/^\s*[-*]\s+/, ''), li); ul.appendChild(li); });
        mount.appendChild(ul);
      } else {
        const p = el('p');
        inline(lines.join(' '), p);
        mount.appendChild(p);
      }
    });
  };

  /* ---------- manga ---------- */

  const POSITIONS = {
    'top-left': [0, 0], top: [50, 0], 'top-right': [100, 0],
    left: [0, 50], center: [50, 50], right: [100, 50],
    'bottom-left': [0, 100], bottom: [50, 100], 'bottom-right': [100, 100],
  };
  const KINDS = ['speech', 'thought', 'shout', 'whisper', 'narration'];
  const TAILS = ['none', 'b', 'bl', 'br', 't', 'tl', 'tr'];
  const FRAMES = ['default', 'none', 'heavy', 'dark'];

  function warn(ctx, msg) { console.warn('[scribes] ' + ctx + ': ' + msg); }

  function anchor(at, fallback) {
    if (Array.isArray(at) && at.length === 2) return at;
    return POSITIONS[at] || POSITIONS[fallback];
  }

  function place(node, xy) {
    node.style.setProperty('--x', xy[0]);
    node.style.setProperty('--y', xy[1]);
  }

  // The one-column phone layout; keep in step with the media query in scribes.css.
  const PHONE = window.matchMedia('(max-width: 599px)');

  // Some bubbles point their tail differently on phones, where they sit somewhere else.
  function syncTails() {
    document.querySelectorAll('[data-tail-phone]').forEach(function (n) {
      n.dataset.tail = PHONE.matches ? n.dataset.tailPhone : n.dataset.tailBase;
    });
  }
  if (PHONE.addEventListener) PHONE.addEventListener('change', syncTails);

  function defaultTail(xy) {
    const side = xy[0] < 34 ? 'l' : xy[0] > 66 ? 'r' : '';
    return (xy[1] <= 50 ? 'b' : 't') + side;
  }

  function renderBubble(b, ctx) {
    if (b.kind && KINDS.indexOf(b.kind) < 0) warn(ctx, 'unknown bubble kind "' + b.kind + '"');
    const kind = KINDS.indexOf(b.kind) >= 0 ? b.kind : 'speech';
    const node = el('p', 'bubble bubble--' + kind);
    const xy = anchor(b.at, 'top-left');
    place(node, xy);

    function tailFor(wanted, at) {
      if (wanted && TAILS.indexOf(wanted) < 0) warn(ctx, 'unknown tail "' + wanted + '"');
      const tail = wanted || defaultTail(at);
      return kind === 'narration' || kind === 'shout' || TAILS.indexOf(tail) < 0 ? 'none' : tail;
    }
    node.dataset.tail = tailFor(b.tail, xy);

    // Phone-only placement: { at, w, tail }. Anything left out follows the sheet.
    const ph = b.phone;
    if (ph) {
      const pxy = anchor(ph.at || b.at, 'top-left');
      node.style.setProperty('--mx', pxy[0]);
      node.style.setProperty('--my', pxy[1]);
      if (ph.w) { node.style.setProperty('--mw', ph.w + '%'); node.classList.add('bubble--phone-sized'); }
      node.dataset.tailBase = node.dataset.tail;
      node.dataset.tailPhone = tailFor(ph.tail || b.tail, pxy);
      if (PHONE.matches) node.dataset.tail = node.dataset.tailPhone;
    }

    if (b.w) { node.style.setProperty('--w', b.w + '%'); node.classList.add('bubble--sized'); }
    if (b.wMin) node.style.setProperty('--w-min', b.wMin + '%'); // narrowest width on phones (default 52)
    if (b.rotate) node.style.setProperty('--r', b.rotate + 'deg');

    // The speaker is always announced to screen readers; sighted readers see it with Notes on.
    if (b.who) node.appendChild(el('span', 'bubble__who', b.who + (kind === 'thought' ? ' (thinking): ' : ': ')));
    node.appendChild(el('span', 'bubble__text', b.text || ''));
    return node;
  }

  function renderSfx(s) {
    const node = el('span', 'sfx' + (s.quiet ? ' sfx--quiet' : ''), s.text || '');
    place(node, anchor(s.at, 'center'));
    if (s.size) node.style.setProperty('--size', s.size);
    if (s.rotate != null) node.style.setProperty('--r', s.rotate + 'deg');
    if (s.color) node.style.setProperty('--sfx-color', s.color);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function renderPanel(p, pageNo, number, page, work) {
    const ctx = work.slug + ' page ' + pageNo + ' panel ' + number;
    const fig = el('figure', 'panel');
    if (p.frame && FRAMES.indexOf(p.frame) < 0) warn(ctx, 'unknown frame "' + p.frame + '"');
    fig.classList.add('panel--' + (FRAMES.indexOf(p.frame) >= 0 ? p.frame : 'default'));

    const cols = page.cols || 6, rows = page.rows || 4;
    let w, h;
    if (Array.isArray(p.grid)) {
      const c = p.grid[0], r = p.grid[1];
      w = p.grid[2] || 1; h = p.grid[3] || 1;
      fig.style.gridArea = r + ' / ' + c + ' / span ' + h + ' / span ' + w;
    } else {
      w = p.w || cols; h = p.h || 1;
      fig.style.gridColumn = 'span ' + w;
      fig.style.gridRow = 'span ' + h;
    }
    // Shape of this panel on the printed sheet, used when phones stack panels full-width.
    const ratio = (w / cols) / ((h / rows) * 1.414);
    fig.style.setProperty('--panel-ar', Math.min(1.7, Math.max(0.75, ratio)).toFixed(3));
    // Phone-only framing: { ar, focus, head }. `head` leaves room above the art for lettering.
    const phone = p.phone || {};
    if (phone.ar) fig.style.setProperty('--phone-ar', phone.ar);
    if (phone.head) { fig.style.setProperty('--head', phone.head + '%'); fig.classList.add('panel--head'); }

    const frame = el('div', 'panel__frame');
    // Optional: a soft, blurred setting image behind the art, so close-ups drawn on plain paper
    // still sit inside the scene. The art is multiplied over it; the art file itself is untouched.
    if (p.art && p.backdrop) {
      fig.classList.add('panel--backdrop');
      const bd = el('div', 'panel__backdrop');
      bd.style.backgroundImage = 'url("works/' + work.slug + '/' + p.backdrop + '")';
      if (p.backdropFocus) bd.style.backgroundPosition = p.backdropFocus;
      bd.setAttribute('aria-hidden', 'true');
      frame.appendChild(bd);
    }
    if (p.art) {
      fig.classList.add('panel--has-art');
      const img = el('img', 'panel__art');
      img.src = 'works/' + work.slug + '/' + p.art;
      // Never fall back to `shot`: it is the artist's brief, not a description of the picture.
      img.alt = p.alt || '';
      if (!p.alt) warn(ctx, 'no alt text for ' + p.art);
      img.loading = 'lazy';
      img.decoding = 'async';
      if (p.focus) img.style.setProperty('--focus', p.focus);
      if (phone.focus) img.style.setProperty('--phone-focus', phone.focus);
      img.onerror = function () {
        warn(ctx, 'missing art ' + p.art);
        img.remove();
        fig.classList.remove('panel--has-art');
        const ph = el('div', 'panel__placeholder');
        ph.appendChild(el('span', 'panel__missing notes-only', 'Missing art: ' + p.art));
        frame.prepend(ph);
      };
      frame.appendChild(img);
    } else {
      frame.appendChild(el('div', 'panel__placeholder'));
    }
    fig.appendChild(frame);

    const note = el('figcaption', 'panel__note');
    note.appendChild(el('span', 'panel__num notes-only', pageNo + '·' + number));
    if (p.shot) note.appendChild(el('span', 'panel__shot', p.shot));
    fig.appendChild(note);

    (p.sfx || []).forEach(function (s) { fig.appendChild(renderSfx(s)); });
    (p.bubbles || []).forEach(function (b) { fig.appendChild(renderBubble(b, ctx)); });
    return fig;
  }

  function renderPage(page, index, work) {
    const sheet = el('section', 'sheet');
    sheet.id = 'page-' + (index + 1);
    sheet.dataset.page = index + 1;
    if (page.title) {
      const t = el('h2', 'sheet__title', page.title);
      t.id = 'page-' + (index + 1) + '-title';
      sheet.setAttribute('aria-labelledby', t.id);
      sheet.appendChild(t);
    } else {
      sheet.setAttribute('aria-label', 'Page ' + (index + 1));
    }

    const pg = el('div', 'page');
    pg.style.setProperty('--cols', page.cols || 6);
    pg.style.setProperty('--rows', page.rows || 4);
    pg.dataset.dir = work.direction === 'rtl' ? 'rtl' : 'ltr';
    (page.panels || []).forEach(function (p, i) {
      pg.appendChild(renderPanel(p, index + 1, i + 1, page, work));
    });
    sheet.appendChild(pg);
    sheet.appendChild(el('p', 'sheet__folio', String(index + 1)));
    return sheet;
  }

  Scribes.renderPages = function (work, mount) {
    work.pages.forEach(function (page, i) { mount.appendChild(renderPage(page, i, work)); });
  };

  // Cast: readers see names + spoiler-free summaries; the artist brief shows with Notes on.
  Scribes.renderCast = function (work, mount) {
    const cast = work.characters || [];
    const notes = work.artistNotes || [];
    if (!cast.length && !notes.length) return;

    const section = el('section', 'cast');
    section.id = 'cast';
    section.setAttribute('aria-labelledby', 'cast-title');
    const h = el('h2', 'cast__heading', 'Cast');
    h.id = 'cast-title';
    section.appendChild(h);

    // Character art from the work's folder; a missing file just leaves no picture.
    function castImage(src, cls, alt) {
      const img = el('img', cls);
      img.src = 'works/' + work.slug + '/' + src;
      img.alt = alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = function () { warn(work.slug + ' cast', 'missing art ' + src); img.remove(); };
      return img;
    }

    const grid = el('div', 'cast__grid');
    cast.forEach(function (c) {
      const card = el('article', 'cast-card');
      if (c.portrait) card.appendChild(castImage(c.portrait, 'cast-card__portrait', c.portraitAlt || 'Full-length design of ' + c.name));
      const head = el('header', 'cast-card__head');
      head.appendChild(el('h3', 'cast-card__name', c.name));
      if (c.role) head.appendChild(el('span', 'chip notes-only', c.role));
      card.appendChild(head);
      if (c.summary) card.appendChild(el('p', 'cast-card__summary', c.summary));

      const brief = el('div', 'cast-card__brief notes-only');
      [['Look', c.look], ['Acting', c.acting]].forEach(function (row) {
        if (!row[1]) return;
        const p = el('p', 'cast-card__row');
        p.appendChild(el('strong', null, row[0]));
        p.appendChild(document.createTextNode(row[1]));
        brief.appendChild(p);
      });
      if (c.swatches && c.swatches.length) {
        const sw = el('ul', 'swatches');
        c.swatches.forEach(function (s) {
          const li = el('li', 'swatch');
          const dot = el('span', 'swatch__dot');
          dot.style.background = s.hex;
          li.appendChild(dot);
          li.appendChild(el('span', null, s.name));
          li.appendChild(el('code', 'swatch__hex', s.hex));
          sw.appendChild(li);
        });
        brief.appendChild(sw);
      }
      if (c.expressions && c.expressions.length) {
        const ex = el('ul', 'expressions');
        c.expressions.forEach(function (x) {
          const li = el('li', 'expression');
          li.appendChild(castImage(x.art, 'expression__art', c.name + ', ' + x.name));
          li.appendChild(el('span', 'expression__name', x.name));
          ex.appendChild(li);
        });
        brief.appendChild(ex);
      }
      if (brief.childNodes.length) card.appendChild(brief);
      grid.appendChild(card);
    });
    section.appendChild(grid);

    if (notes.length) {
      const wrap = el('div', 'artist-notes notes-only');
      wrap.appendChild(el('h3', 'artist-notes__heading', 'Notes for the artist'));
      notes.forEach(function (n) {
        const block = el('div', 'note-block');
        block.appendChild(el('h4', 'note-block__title', n.title));
        if (n.image) block.appendChild(castImage(n.image, 'note-block__image', n.alt || n.title));
        (Array.isArray(n.text) ? n.text : [n.text]).forEach(function (t) { block.appendChild(el('p', null, t)); });
        wrap.appendChild(block);
      });
      section.appendChild(wrap);
    }
    mount.appendChild(section);
  };
})();
