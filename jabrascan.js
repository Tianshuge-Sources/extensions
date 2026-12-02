// JabraScan (jabrascan.net) · Tianshuge
//
// An extension in the LNReader plugin format, written from scratch: there was
// no official one for this site. JabraScan is not WordPress: its pages build
// themselves from a few public files, and this extension reads those same
// files instead of the pages:
//   - Library, filters and search: the site's catalogue API (obras/carrousel),
//     one request for every work, with its latest chapter.
//   - Novel: the catalogue file (obras.xml) and the work's chapter list
//     (books/<work>.json).
//   - Covers: the image subdomain used by the site's own createPicture()
//     (img.jabrascan.net), at the largest size its srcset offers.
//   - Chapter: the site's file subdomain (books.jabrascan.net). Text chapters
//     (.txt) hold a list of formatted blocks, rendered here; PDF chapters are
//     requested like any page and the app hands them over as paragraphs.
// Scheduled chapters stay hidden until their date, as on the site.
'use strict';
Object.defineProperty(exports, '__esModule', { value: true });

var fetchLib = require('@libs/fetch');
var FilterTypes = require('@libs/filterInputs').FilterTypes;
var NovelStatus = require('@libs/novelStatus').NovelStatus;
var defaultCover = require('@libs/defaultCover').defaultCover;

var SITE = 'https://jabrascan.net/';
// js/utils.js, createPicture(): covers moved to this subdomain, and -900w is
// the largest srcset entry (checked 2/12/2026).
var IMGS = 'https://img.jabrascan.net/';
var IMAGE_VERSION = '?v=20261022';
// js/lectorpdfmod.js, cargarDocumento(): the site now reads chapters from here
// instead of its old GitHub repository (checked 2/12/2026).
var BOOKS = 'https://books.jabrascan.net/';

// The site writes the same genre in several ways (Acción, Accion, Acció…):
// each option covers all of them.
var GENRES = [
  ['Academia', ['academia']], ['Acción', ['accion', 'accio']], ['Adulto', ['adulto', 'adultos', 'adult', 'r18', 'sexo']],
  ['Artes marciales', ['artes marciales', 'murim']], ['Aventura', ['aventura']], ['Comedia', ['comedia', 'parodia', 'rom-com']],
  ['Cultivo', ['cultivo', 'xuanhuan', 'wuxia']], ['Drama', ['drama']], ['Ecchi', ['ecchi']],
  ['Escolar', ['escolar', 'vida escolar', 'romance escolar']], ['Fantasía', ['fantasia']],
  ['Harén', ['harem', 'haren']], ['Isekai', ['isekai']], ['Maduro', ['maduro']], ['Magia', ['magia']],
  ['Misterio', ['misterio']], ['Psicológico', ['psicologico']], ['Recuentos de la vida', ['recuentos de vida', 'recuentos de la vida', 'iyashikei']],
  ['Reencarnación', ['reencarnacion', 'renacimiento', 'transmigracion', 'regresion']], ['Romance', ['romance', 'romanc']],
  ['Sistema', ['sistema']], ['Sobrenatural', ['sobrenatural', 'superpoderes', 'vampiros']], ['Tragedia', ['tragedia']],
  ['Videojuegos', ['realidad virtual', 'videojuegos (vrmmorpg)', 'videojuegos']]
];

var ORIGINS = [['Corea', 'coreana'], ['Japón', 'japonesa'], ['China', 'china'], ['Inglés', 'inglesa'], ['Estados Unidos', 'usa']];

function options(pairs) {
  return pairs.map(function (pair) { return { label: pair[0], value: typeof pair[1] === 'string' ? pair[1] : pair[0] }; });
}

var ACCENTS = new RegExp('[\\u0300-\\u036f]', 'g');
function plain(value) {
  var s = String(value == null ? '' : value).toLowerCase().trim();
  if (typeof s.normalize === 'function') s = s.normalize('NFD').replace(ACCENTS, '');
  return s.replace(/\s+/g, ' ');
}

function absolute(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return SITE + String(path || '').replace(/^\/+/, '');
}

function text(url) {
  return fetchLib.fetchApi(url).then(function (response) {
    if (response.ok === false) throw new Error('http:' + response.status);
    return response.text();
  });
}

function json(url) {
  return text(url).then(function (body) { return JSON.parse(body); });
}

// A work's key goes into addresses: only letters, digits, «_» and «-».
function validKey(key) {
  return /^[A-Za-z0-9_-]+$/.test(String(key || ''));
}

function cover(images) {
  var list = Array.isArray(images) ? images : [images];
  var first = String(list.filter(Boolean)[0] || '').trim();
  if (!first) return defaultCover;
  if (/^https?:/i.test(first)) return /^https:/i.test(first) ? first : defaultCover;
  // The site strips the extension and appends -900w.webp to the path as listed;
  // paths may contain folders and spaces, so encode each part separately.
  var path = first.replace(/^(img\/)+/, '').replace(/^\/+/, '')
    .replace(/\.(jpg|jpeg|png|webp|avif)$/i, '');
  if (!path || path.indexOf('..') !== -1) return defaultCover;
  path = path.split('/').map(function (part) { return encodeURIComponent(part); }).join('/');
  return IMGS + path + '-900w.webp' + IMAGE_VERSION;
}

// Like the site's reader: from chapter 1000 on, the folder carries the
// thousands, and every chapter lives in a subdomain of the site.
function chapterPath(key, number, file) {
  var folder = key + (number > 999 ? String(number).slice(0, -3) : '');
  return BOOKS + folder + '/' + encodeURIComponent(String(file));
}

function catalogue() {
  return json(SITE + 'obras/carrousel').then(function (works) {
    return (Array.isArray(works) ? works : []).filter(function (work) {
      return work && plain(work.visible) === 'si' && validKey(work.obra_id);
    });
  });
}

// obras.xml, read by hand: a handful of flat tags per work.
function cdata(value) {
  return String(value || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
}
function entities(value) {
  return String(value || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
}
function tags(block, name) {
  var found = [], re = new RegExp('<' + name + '>([\\s\\S]*?)</' + name + '>', 'g'), m;
  while ((m = re.exec(block))) found.push(entities(cdata(m[1])).trim());
  return found;
}
function tag(block, name) { return tags(block, name)[0] || ''; }

function xmlWorks(xml) {
  var works = {};
  String(xml || '').split('<obra>').slice(1).forEach(function (block) {
    var key = tag(block, 'clave');
    if (validKey(key)) works[key] = block;
  });
  return works;
}

function genresOf(value) {
  return String(value || '').split(',').map(function (g) { return g.trim(); }).filter(Boolean);
}

function matchesGenre(genres, wanted) {
  var names = genres.map(plain);
  return wanted.some(function (label) {
    var entry = GENRES.filter(function (g) { return g[0] === label; })[0];
    var aliases = entry ? entry[1] : [plain(label)];
    return names.some(function (name) { return aliases.indexOf(name) !== -1; });
  });
}

function originOf(value) {
  var s = plain(value);
  for (var i = 0; i < ORIGINS.length; i++) if (s.indexOf(ORIGINS[i][1]) !== -1) return ORIGINS[i][1];
  return '';
}

function chosen(filters, key) {
  var value = filters && filters[key] && filters[key].value;
  return Array.isArray(value) ? value : [];
}

function row(work) {
  return { name: String(work.nombreobra || work.obra_id).trim(), path: '#' + work.obra_id, cover: cover(work.imagen) };
}

function Plugin() {
  this.id = 'jabrascan';
  this.name = 'JabraScan';
  this.site = SITE;
  this.version = '1.0.2';
  this.icon = 'icons/jabrascan.png';
  this.filters = {
    orden: {
      type: FilterTypes.Picker, label: 'Ordenar por', value: 'latest',
      options: options([['Últimos capítulos', 'latest'], ['Mejor valoradas', 'rating'], ['Nuevas en la web', 'new'], ['A — Z', 'az']])
    },
    genero: { type: FilterTypes.CheckboxGroup, label: 'Género', value: [], options: options(GENRES.map(function (g) { return [g[0], g[0]]; })) },
    estado: {
      type: FilterTypes.CheckboxGroup, label: 'Estado', value: [],
      options: options([['En curso', 'activo'], ['Finalizada', 'finalizado'], ['En pausa', 'pausado']])
    },
    origen: { type: FilterTypes.CheckboxGroup, label: 'Origen', value: [], options: options(ORIGINS) },
    adulto: {
      type: FilterTypes.Picker, label: 'Contenido adulto', value: '',
      options: options([['Todo', ''], ['Sin contenido adulto', 'no'], ['Sólo contenido adulto', 'si']])
    }
  };
}

Plugin.prototype.popularNovels = function (page, opts) {
  // The whole catalogue fits in one page.
  if (page > 1) return Promise.resolve([]);
  var filters = (opts && opts.filters) || this.filters;
  var order = (opts && opts.showLatestNovels) ? 'latest' : ((filters.orden && filters.orden.value) || 'latest');
  var genres = chosen(filters, 'genero'), states = chosen(filters, 'estado'), origins = chosen(filters, 'origen');
  var adult = (filters.adulto && filters.adulto.value) || '';
  // The API leaves out the genres of some works: with a genre filter, they
  // come from obras.xml.
  var categories = genres.length ? text(SITE + 'obras.xml').then(xmlWorks) : Promise.resolve(null);
  return Promise.all([catalogue(), categories]).then(function (both) {
    var works = both[0], xml = both[1];
    works = works.filter(function (work) {
      if (states.length && states.indexOf(plain(work.estado)) === -1) return false;
      if (origins.length && origins.indexOf(originOf(work.ubicacion)) === -1) return false;
      var isAdult = plain(work.adulto) === 'adulto';
      if (adult === 'si' && !isAdult) return false;
      if (adult === 'no' && isAdult) return false;
      if (genres.length) {
        var listed = genresOf(work.Categorias);
        if (!listed.length && xml && xml[work.obra_id]) listed = genresOf(tag(xml[work.obra_id], 'categoria'));
        if (!matchesGenre(listed, genres)) return false;
      }
      return true;
    });
    var by = {
      latest: function (a, b) { return String(b.UltimoCapFecha || '').localeCompare(String(a.UltimoCapFecha || '')); },
      rating: function (a, b) { return (parseFloat(b.valoracion) || 0) - (parseFloat(a.valoracion) || 0); },
      'new': function (a, b) { return String(b.fechaCreacion || '').localeCompare(String(a.fechaCreacion || '')); },
      az: function (a, b) { return plain(a.nombreobra).localeCompare(plain(b.nombreobra)); }
    }[order] || null;
    if (by) works = works.slice().sort(by);
    return works.map(row);
  });
};

Plugin.prototype.searchNovels = function (term, page) {
  if (page > 1) return Promise.resolve([]);
  var wanted = plain(term);
  return catalogue().then(function (works) {
    return works.filter(function (work) {
      var names = [work.nombreobra, work.autor].concat(Array.isArray(work.nombresAlternativos) ? work.nombresAlternativos : []);
      return names.some(function (name) { return plain(name).indexOf(wanted) !== -1; });
    }).map(row);
  });
};

function statusFrom(value) {
  var s = plain(value);
  if (/activ|curso/.test(s)) return NovelStatus.Ongoing;
  if (/finaliz|complet/.test(s)) return NovelStatus.Completed;
  if (/paus/.test(s)) return NovelStatus.OnHiatus;
  if (/cancel/.test(s)) return NovelStatus.Cancelled;
  return NovelStatus.Unknown;
}

// «04-10-2026» (and, just in case, «2026-10-04»), as a date at midnight.
function day(value) {
  var m = /^(\d{1,2})-(\d{1,2})-(\d{4})/.exec(String(value || '').trim());
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
  m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(value || '').trim());
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  return null;
}
function iso(date) {
  function two(n) { return (n < 10 ? '0' : '') + n; }
  return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate());
}

// The volume or arc a chapter belongs to, from its «tituloObra»: «Shadow
// Slave Vol 07» → «Vol 07», «Arco del Cambio (Otonari…)» → «Arco del Cambio».
// Nothing when it is just the work's name.
function volumeOf(title, names) {
  var t = String(title || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  if (!t) return '';
  var p = plain(t);
  for (var i = 0; i < names.length; i++) {
    var n = plain(names[i]);
    if (!n) continue;
    if (p === n) return '';
    if (p.indexOf(n + ' ') === 0) return t.slice(names[i].trim().length).replace(/^[\s:·,-]+/, '').trim();
  }
  return t;
}

// «Vol 07·El Borde», «v03.29·Terminando…», «a2c7 - El ángel…»: the leading
// code repeats the volume, which already groups the chapter.
function chapterTitle(name) {
  var s = String(name || '').trim();
  var dot = s.indexOf('·');
  if (dot > 0 && dot <= 12 && /\d/.test(s.slice(0, dot))) s = s.slice(dot + 1).trim();
  return s.replace(/^a\d+c\d+\s*-\s*/i, '').trim();
}

Plugin.prototype.parseNovel = function (novelPath) {
  var key = String(novelPath || '').replace(/^#/, '').split('/')[0];
  if (!validKey(key)) return Promise.reject(new Error('Obra desconocida: ' + novelPath));
  return Promise.all([text(SITE + 'obras.xml'), json(SITE + 'books/' + key + '.json')]).then(function (both) {
    var block = xmlWorks(both[0])[key] || '';
    var names = tags(block, 'nombreobra').filter(Boolean);
    var novel = {
      path: '#' + key,
      name: names[0] || key,
      cover: cover(tags(block, 'imagen')),
      author: tag(block, 'autor') || undefined,
      status: statusFrom(tag(block, 'estado')),
      chapters: []
    };
    var genres = genresOf(tag(block, 'categoria'));
    if (plain(tag(block, 'adulto')) === 'adulto' && !matchesGenre(genres, ['Adulto'])) genres.push('Adulto');
    novel.genres = genres.join(',');

    var synopsis = tag(block, 'sinopsis').split('\n').map(function (line) { return line.replace(/\s+/g, ' ').trim(); })
      .filter(Boolean).join('\n');
    var info = [];
    if (names.length > 1) info.push('Otros títulos: ' + names.slice(1).join(' · '));
    if (tag(block, 'ubicacion')) info.push('Origen: ' + tag(block, 'ubicacion'));
    if (tag(block, 'traductor')) info.push('Traducción: ' + tag(block, 'traductor'));
    novel.summary = [synopsis, info.join('\n')].filter(Boolean).join('\n\n');

    var today = new Date(); today.setHours(0, 0, 0, 0);
    var list = (both[1] && Array.isArray(both[1][key])) ? both[1][key] : [];
    var chapters = [];
    list.forEach(function (chapter, index) {
      if (!chapter || !chapter.NombreArchivo || chapter.numCapitulo == null) return;
      var date = day(chapter.Fecha);
      // Scheduled for later: the site does not show it yet, nor does this.
      if (!date || date > today) return;
      var number = chapter.numCapitulo;
      var volume = volumeOf(chapter.tituloObra, names);
      var title = chapterTitle(chapter.nombreCapitulo);
      chapters.push({
        name: (volume ? '[' + volume + '] ' : '') + 'Capítulo ' + String(number).trim() + (title ? ': ' + title : ''),
        path: chapterPath(key, number, chapter.NombreArchivo),
        releaseTime: iso(date),
        chapterNumber: parseFloat(String(number).replace(/[^0-9.]/g, '')) || undefined,
        order: index
      });
    });
    chapters.sort(function (a, b) {
      return ((a.chapterNumber || 0) - (b.chapterNumber || 0)) || (a.order - b.order);
    });
    novel.chapters = chapters.map(function (chapter) { delete chapter.order; return chapter; });
    return novel;
  });
};

// A text chapter is a Python literal: a list of dictionaries with single-quoted
// strings. The site parses it with a dynamic code constructor, which extensions
// cannot use, so read this small subset character by character instead.
function pythonValue(raw) {
  var s = String(raw || '').trim(), i = 0;
  function fail() { throw new Error('El capítulo no tiene el formato de texto de JabraScan'); }
  function spaces() { while (i < s.length && /\s/.test(s.charAt(i))) i++; }
  function readString() {
    var quote = s.charAt(i++), out = '';
    while (i < s.length) {
      var ch = s.charAt(i++);
      if (ch === quote) return out;
      if (ch === '\\') {
        var e = s.charAt(i++);
        if (e === 'n') out += '\n';
        else if (e === 'r') out += '\r';
        else if (e === 't') out += '\t';
        else if (e === 'u') {
          var hex = s.substr(i, 4);
          if (!/^[0-9a-fA-F]{4}$/.test(hex)) fail();
          out += String.fromCharCode(parseInt(hex, 16)); i += 4;
        } else out += e;
      } else out += ch;
    }
    fail();
  }
  function readValue(depth) {
    if (depth > 8) fail();
    spaces();
    var ch = s.charAt(i);
    if (ch === "'" || ch === '"') return readString();
    if (ch === '[') {
      i++; var arr = []; spaces();
      if (s.charAt(i) === ']') { i++; return arr; }
      while (i < s.length) {
        arr.push(readValue(depth + 1)); spaces();
        if (s.charAt(i) === ',') { i++; continue; }
        if (s.charAt(i) === ']') { i++; return arr; }
        fail();
      }
      fail();
    }
    if (ch === '{') {
      i++; var obj = {}; spaces();
      if (s.charAt(i) === '}') { i++; return obj; }
      while (i < s.length) {
        var key = readValue(depth + 1);
        if (typeof key !== 'string') fail();
        spaces();
        if (s.charAt(i) !== ':') fail();
        i++;
        obj[key] = readValue(depth + 1); spaces();
        if (s.charAt(i) === ',') { i++; continue; }
        if (s.charAt(i) === '}') { i++; return obj; }
        fail();
      }
      fail();
    }
    var rest = s.slice(i);
    var num = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(rest);
    if (num) { i += num[0].length; return parseFloat(num[0]); }
    var word = /^(True|False|None)\b/.exec(rest);
    if (word) { i += word[0].length; return word[0] === 'True' ? true : word[0] === 'False' ? false : null; }
    fail();
  }
  var value = readValue(0);
  spaces();
  if (i !== s.length) fail();
  return value;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderText(body) {
  var blocks = pythonValue(body);
  if (!Array.isArray(blocks) || !blocks.length) throw new Error('El capítulo de texto está vacío');
  var out = [];
  blocks.forEach(function (block) {
    if (!block || typeof block !== 'object') return;
    var kind = String(block.tipo || '').toLowerCase();
    var image = block.src || block.imagen || block.url;
    if (kind === 'imagen' || kind === 'image' || (typeof block.imagen === 'string' && block.imagen)) {
      if (typeof image === 'string' && /^https:\/\//i.test(image))
        out.push('<img src="' + escapeHtml(image) + '" alt="' + escapeHtml(block.alt || '') + '">');
      return;
    }
    var lines = String(block.texto || '').replace(/\r/g, '').split('\n')
      .map(function (line) { return line.trim(); }).filter(Boolean);
    if (!lines.length) return;
    // The title comes as a large, centred, bold block; the rest are lines of
    // text, each rendered as a paragraph like the site's own reader does.
    if (block.align === 'center' && (Number(block.tamano) >= 18 || block.negrita)) {
      out.push('<h2>' + escapeHtml(lines.join(' ')) + '</h2>');
    } else {
      lines.forEach(function (line) {
        var html = escapeHtml(line);
        if (block.negrita) html = '<strong>' + html + '</strong>';
        if (block.cursiva) html = '<em>' + html + '</em>';
        out.push('<p>' + html + '</p>');
      });
    }
  });
  if (!out.length) throw new Error('El capítulo de texto no tiene contenido legible');
  return '<div class="chapter-content">' + out.join('') + '</div>';
}

Plugin.prototype.parseChapter = function (chapterPath) {
  if (/\.pdf(?:\?.*)?$/i.test(chapterPath)) {
    // The extension cannot read PDFs, but it does not have to: the app's
    // transport turns a PDF response into paragraphs (<h2>, <p>) before the
    // extension sees it. Anything else is not a readable chapter.
    return text(absolute(chapterPath)).then(function (html) {
      var body = String(html || '').trim();
      if (!/^<(h2|p)>/.test(body)) throw new Error('El capítulo no es un PDF legible');
      return '<div class="chapter-content">' + body + '</div>';
    });
  }
  if (!/\.txt(?:\?.*)?$/i.test(chapterPath)) throw new Error('Formato de capítulo desconocido: ' + chapterPath);
  return text(absolute(chapterPath)).then(renderText);
};

Plugin.prototype.resolveUrl = function (path) {
  return absolute(path);
};

exports.default = new Plugin();
