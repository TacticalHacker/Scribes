/*
 * Scribes: a small manga page renderer.
 *
 * A story is plain data: story -> pages -> panels -> bubbles / sfx.
 * Each story lives in stories/<slug>/story.js and calls Scribes.story({...}).
 * Classic <script> loading is used on purpose, so the site also works when
 * index.html is opened straight from disk (file://), where fetch() and ES
 * modules are blocked.
 *
 * See README.md for the full field reference, and stories/_template/story.js
 * for a working example of every panel, bubble and SFX option.
 */
(function () {
  'use strict';

  const Scribes = (window.Scribes = window.Scribes || {});
  const stories = {};
  let catalog = [];

  // Named bubble / sfx positions as [x%, y%] anchors inside the panel.
  const POSITIONS = {
    'top-left': [0, 0], top: [50, 0], 'top-right': [100, 0],
    left: [0, 50], center: [50, 50], right: [100, 50],
    'bottom-left': [0, 100], bottom: [50, 100], 'bottom-right': [100, 100],
  };
  const KINDS = ['speech', 'thought', 'shout', 'whisper', 'narration'];
  const TAILS = ['none', 'b', 'bl', 'br', 't', 'tl', 'tr'];
  const FRAMES = ['default', 'none', 'heavy', 'dark'];
  const STATUS_LABELS = { draft: 'Draft', 'in-progress': 'In progress', complete: 'Complete' };

  /* ---------- registry & loading ---------- */

  Scribes.story = function (def) {
    if (!def || !def.slug) throw new Error('Scribes.story() needs a slug');
    def.pages = def.pages || [];
    stories[def.slug] = def;
    return def;
  };

  Scribes.catalog = function (slugs) {
    catalog = slugs.slice();
  };

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }

  Scribes.loadCatalog = function () {
    if (catalog.length) return Promise.resolve(catalog.slice());
    return loadScript('stories/catalog.js').then(function () { return catalog.slice(); });
  };

  Scribes.loadStory = function (slug) {
    if (!/^[a-z0-9_-]+$/i.test(slug || '')) {
      return Promise.reject(new Error('"' + slug + '" is not a valid story name.'));
    }
    if (stories[slug]) return Promise.resolve(stories[slug]);
    return loadScript('stories/' + slug + '/story.js').then(function () {
      if (!stories[slug]) {
        throw new Error('stories/' + slug + '/story.js loaded, but it did not call Scribes.story() with slug "' + slug + '".');
      }
      return stories[slug];
    });
  };

  Scribes.stats = function (story) {
    let panels = 0;
    let drawn = 0;
    story.pages.forEach(function (page) {
      (page.panels || []).forEach(function (p) {
        panels += 1;
        if (p.art) drawn += 1;
      });
    });
    return { pages: story.pages.length, panels: panels, drawn: drawn };
  };

  Scribes.statusLabel = function (status) {
    return STATUS_LABELS[status] || STATUS_LABELS.draft;
  };

  /* ---------- tiny DOM helper ---------- */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  Scribes.el = el;

  function anchor(at, fallback) {
    if (Array.isArray(at) && at.length === 2) return at;
    return POSITIONS[at] || POSITIONS[fallback];
  }

  function place(node, xy) {
    node.style.setProperty('--x', xy[0]);
    node.style.setProperty('--y', xy[1]);
  }

  // Bubbles near the top point their tail down, near the bottom point it up.
  function defaultTail(xy) {
    const side = xy[0] < 34 ? 'l' : xy[0] > 66 ? 'r' : '';
    return (xy[1] <= 50 ? 'b' : 't') + side;
  }

  /* ---------- renderers ---------- */

  function renderBubble(b) {
    const kind = KINDS.indexOf(b.kind) >= 0 ? b.kind : 'speech';
    const node = el('p', 'bubble bubble--' + kind);
    const xy = anchor(b.at, 'top-left');
    place(node, xy);

    let tail = b.tail || defaultTail(xy);
    if (kind === 'narration' || kind === 'shout' || TAILS.indexOf(tail) < 0) tail = 'none';
    node.dataset.tail = tail;

    if (b.w) node.style.width = b.w + '%';
    if (b.rotate) node.style.setProperty('--r', b.rotate + 'deg');

    if (b.who) node.appendChild(el('span', 'bubble__who', b.who));
    node.appendChild(el('span', 'bubble__text', b.text || ''));
    return node;
  }

  function renderSfx(s) {
    const node = el('span', 'sfx', s.text || '');
    place(node, anchor(s.at, 'center'));
    if (s.size) node.style.setProperty('--size', s.size);
    if (s.rotate != null) node.style.setProperty('--r', s.rotate + 'deg');
    if (s.color) node.style.setProperty('--sfx-color', s.color);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function renderPlaceholder(frame, message) {
    const ph = el('div', 'panel__placeholder');
    if (message) ph.appendChild(el('span', 'panel__missing', message));
    frame.appendChild(ph);
  }

  function renderPanel(p, number, story) {
    const fig = el('figure', 'panel');
    const frameStyle = FRAMES.indexOf(p.frame) >= 0 ? p.frame : 'default';
    fig.classList.add('panel--' + frameStyle);

    if (Array.isArray(p.grid)) {
      const c = p.grid[0], r = p.grid[1], w = p.grid[2] || 1, h = p.grid[3] || 1;
      fig.style.gridArea = r + ' / ' + c + ' / span ' + h + ' / span ' + w;
    } else {
      fig.style.gridColumn = 'span ' + (p.w || 6);
      fig.style.gridRow = 'span ' + (p.h || 1);
    }

    const frame = el('div', 'panel__frame');
    if (p.art) {
      fig.classList.add('panel--has-art');
      const img = el('img', 'panel__art');
      img.src = 'stories/' + story.slug + '/' + p.art;
      img.alt = p.alt || p.shot || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      if (p.focus) img.style.objectPosition = p.focus;
      img.onerror = function () {
        img.remove();
        fig.classList.remove('panel--has-art');
        renderPlaceholder(frame, 'Missing art: ' + p.art);
      };
      frame.appendChild(img);
    } else {
      renderPlaceholder(frame);
    }

    const note = el('figcaption', 'panel__note');
    note.appendChild(el('span', 'panel__num', 'P' + number));
    if (p.shot) note.appendChild(document.createTextNode(p.shot));
    frame.appendChild(note);
    fig.appendChild(frame);

    (p.sfx || []).forEach(function (s) { fig.appendChild(renderSfx(s)); });
    (p.bubbles || []).forEach(function (b) { fig.appendChild(renderBubble(b)); });
    return fig;
  }

  function renderPage(page, index, story) {
    const sheet = el('section', 'sheet');
    sheet.id = 'page-' + (index + 1);
    sheet.dataset.page = index + 1;
    if (page.title) sheet.appendChild(el('h2', 'sheet__title', page.title));

    const pg = el('div', 'page');
    pg.style.setProperty('--cols', page.cols || 6);
    pg.style.setProperty('--rows', page.rows || 4);
    pg.dataset.dir = story.direction === 'rtl' ? 'rtl' : 'ltr';
    (page.panels || []).forEach(function (p, i) {
      pg.appendChild(renderPanel(p, i + 1, story));
    });
    sheet.appendChild(pg);
    sheet.appendChild(el('p', 'sheet__folio', String(index + 1)));
    return sheet;
  }

  Scribes.renderPages = function (story, mount) {
    story.pages.forEach(function (page, i) {
      mount.appendChild(renderPage(page, i, story));
    });
  };

  Scribes.renderCast = function (story, mount) {
    const cast = story.characters || [];
    const notes = story.notes || [];
    if (!cast.length && !notes.length) return;

    const section = el('section', 'cast');
    section.id = 'cast';
    section.appendChild(el('h2', 'cast__heading', 'Cast & notes'));

    const grid = el('div', 'cast__grid');
    cast.forEach(function (c) {
      const card = el('article', 'cast-card');
      const head = el('header', 'cast-card__head');
      head.appendChild(el('h3', 'cast-card__name', c.name));
      if (c.role) head.appendChild(el('span', 'chip', c.role));
      card.appendChild(head);
      if (c.summary) card.appendChild(el('p', 'cast-card__summary', c.summary));
      [['Look', c.look], ['Acting', c.acting]].forEach(function (row) {
        if (!row[1]) return;
        const p = el('p', 'cast-card__row');
        p.appendChild(el('strong', null, row[0]));
        p.appendChild(document.createTextNode(row[1]));
        card.appendChild(p);
      });
      if (c.swatches && c.swatches.length) {
        const sw = el('ul', 'swatches');
        c.swatches.forEach(function (s) {
          const li = el('li', 'swatch');
          const dot = el('span', 'swatch__dot');
          dot.style.background = s.hex;
          li.appendChild(dot);
          li.appendChild(document.createTextNode(s.name));
          sw.appendChild(li);
        });
        card.appendChild(sw);
      }
      grid.appendChild(card);
    });
    section.appendChild(grid);

    notes.forEach(function (n) {
      const block = el('div', 'note-block');
      block.appendChild(el('h3', 'note-block__title', n.title));
      (Array.isArray(n.text) ? n.text : [n.text]).forEach(function (t) {
        block.appendChild(el('p', null, t));
      });
      section.appendChild(block);
    });
    mount.appendChild(section);
  };
})();
