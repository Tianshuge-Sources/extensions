// SkyNovels (www.skynovels.net) · Tianshuge
//
// Novel Sources · corrección del taller. Parte 1: la extensión oficial de
// LNReader, versión 1.1.0, sin tocar (github.com/LNReader/lnreader-plugins;
// licencia MIT, © 2021 Rajarshee Chatterjee; texto completo en
// LICENSE-LNReader.txt).
// Parte 2, al final: la corrección. Desde 1.2.0 lee la API v1, restaura lista,
// búsqueda, ficha e índice y abre los capítulos gratuitos con la sesión de
// lectura pública de la web; los de pago se marcan con 🔒.
var e=this&&this.__awaiter||function(e,n,a,l){return new(a||(a=Promise))((function(t,o){function i(e){try{u(l.next(e))}catch(e){o(e)}}function r(e){try{u(l.throw(e))}catch(e){o(e)}}function u(e){var n;e.done?t(e.value):(n=e.value,n instanceof a?n:new a((function(e){e(n)}))).then(i,r)}u((l=l.apply(e,n||[])).next())}))},n=this&&this.__generator||function(e,n){var a,l,t,o={label:0,sent:function(){if(1&t[0])throw t[1];return t[1]},trys:[],ops:[]},i=Object.create(("function"==typeof Iterator?Iterator:Object).prototype);return i.next=r(0),i.throw=r(1),i.return=r(2),"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this}),i;function r(r){return function(u){return function(r){if(a)throw new TypeError("Generator is already executing.");for(;i&&(i=0,r[0]&&(o=0)),o;)try{if(a=1,l&&(t=2&r[0]?l.return:r[0]?l.throw||((t=l.return)&&t.call(l),0):l.next)&&!(t=t.call(l,r[1])).done)return t;switch(l=0,t&&(r=[2&r[0],t.value]),r[0]){case 0:case 1:t=r;break;case 4:return o.label++,{value:r[1],done:!1};case 5:o.label++,l=r[1],r=[0];continue;case 7:r=o.ops.pop(),o.trys.pop();continue;default:if(!(t=o.trys,(t=t.length>0&&t[t.length-1])||6!==r[0]&&2!==r[0])){o=0;continue}if(3===r[0]&&(!t||r[1]>t[0]&&r[1]<t[3])){o.label=r[1];break}if(6===r[0]&&o.label<t[1]){o.label=t[1],t=r;break}if(t&&o.label<t[2]){o.label=t[2],o.ops.push(r);break}t[2]&&o.ops.pop(),o.trys.pop();continue}r=n.call(e,o)}catch(e){r=[6,e],l=0}finally{a=t=0}if(5&r[0])throw r[1];return{value:r[0]?r[1]:void 0,done:!0}}([r,u])}}};Object.defineProperty(exports,"__esModule",{value:!0});var a=require("@libs/fetch"),l=require("@libs/filterInputs"),t=function(){function t(){this.id="skynovels",this.name="SkyNovels",this.site="https://www.skynovels.net/",this.apiSite="https://api.skynovels.net/api/",this.version="1.1.0",this.icon="src/es/skynovels/icon.png",this.filters={genres:{type:l.FilterTypes.CheckboxGroup,label:"Generos",value:[],options:[{label:"Acción",value:"9"},{label:"Adulto",value:"38"},{label:"Artes marciales",value:"3"},{label:"Aventura",value:"2"},{label:"BL",value:"40"},{label:"Comedia",value:"7"},{label:"Cosas de la vida",value:"26"},{label:"Cultivación",value:"19"},{label:"Drama",value:"8"},{label:"Ecchi",value:"21"},{label:"Fantasia",value:"4"},{label:"Gender Bender",value:"10"},{label:"GL",value:"41"},{label:"Harem",value:"12"},{label:"Histórico",value:"32"},{label:"Horror",value:"39"},{label:"LitRPG",value:"31"},{label:"Maduro",value:"1"},{label:"Magia",value:"16"},{label:"Misterio",value:"22"},{label:"Mundo Moderno",value:"34"},{label:"Psicológico",value:"27"},{label:"Recuentos de la vida",value:"36"},{label:"Reencarnación",value:"23"},{label:"Romance",value:"5"},{label:"Sci-Fi",value:"17"},{label:"Seinen",value:"18"},{label:"Shoujo",value:"33"},{label:"Shounen",value:"13"},{label:"Sobrenatural",value:"20"},{label:"Supervivencia",value:"25"},{label:"Suspenso",value:"35"},{label:"Tragedia",value:"14"},{label:"Transmigración",value:"24"},{label:"Vida Escolar",value:"29"},{label:"Xianxia",value:"6"},{label:"Xuanhuan",value:"11"},{label:"Yaoi",value:"30"},{label:"Sin género indicado",value:"37"}]}}}return t.prototype.popularNovels=function(l,t){return e(this,arguments,void 0,(function(e,l){var t,o,i,r,u,s,c,v=this,h=l.filters;return n(this,(function(n){switch(n.label){case 0:return t=(null===(s=null==h?void 0:h.genres)||void 0===s?void 0:s.value)||[],o=t.length>0?"updated":"rating",i="".concat(this.apiSite,"novels?page=").concat(e,"&order=").concat(o),t.length>0&&(i+="&genres=".concat(t.join(","))),[4,(0,a.fetchApi)(i,{headers:{"Cache-Control":"no-cache"}})];case 1:return[4,n.sent().json()];case 2:return r=n.sent(),u=[],null===(c=r.novels)||void 0===c||c.forEach((function(e){var n=e.nvl_title,a=v.apiSite+"get-image/"+e.image+"/novels/false",l="novelas/"+e.id+"/"+e.nvl_name+"/";u.push({name:n,cover:a,path:l})})),[2,u]}}))}))},t.prototype.parseNovel=function(l){return e(this,void 0,void 0,(function(){var e,t,o,i,r,u,s,c,v,h;return n(this,(function(n){switch(n.label){case 0:return e=l.split("/")[1],t=this.apiSite+"novel/"+e+"/reading?&q",[4,(0,a.fetchApi)(t,{headers:{"Cache-Control":"no-cache"}})];case 1:return[4,n.sent().json()];case 2:return o=n.sent(),i=null===(c=null==o?void 0:o.novel)||void 0===c?void 0:c[0],(r={path:l,name:(null==i?void 0:i.nvl_title)||"Untitled"}).cover=this.apiSite+"get-image/"+(null==i?void 0:i.image)+"/novels/false",u=[],null===(v=null==i?void 0:i.genres)||void 0===v||v.forEach((function(e){return u.push(e.genre_name)})),r.genres=u.join(","),r.author=null==i?void 0:i.nvl_writer,r.summary=null==i?void 0:i.nvl_content,r.status=null==i?void 0:i.nvl_status,s=[],null===(h=null==i?void 0:i.volumes)||void 0===h||h.forEach((function(e){var n;null===(n=null==e?void 0:e.chapters)||void 0===n||n.forEach((function(e){var n=e.chp_index_title,a=new Date(e.createdAt).toDateString(),t=l+e.id+"/"+e.chp_name;s.push({name:n,releaseTime:a,path:t})}))})),r.chapters=s,[2,r]}}))}))},t.prototype.parseChapter=function(l){return e(this,void 0,void 0,(function(){var e,t,o,i,r;return n(this,(function(n){switch(n.label){case 0:return e=l.split("/")[3],t="".concat(this.apiSite,"novel-chapter/").concat(e),[4,(0,a.fetchApi)(t,{headers:{"Cache-Control":"no-cache"}})];case 1:return[4,n.sent().json()];case 2:return o=n.sent(),i=null===(r=null==o?void 0:o.chapter)||void 0===r?void 0:r[0],[2,((null==i?void 0:i.chp_content)||"").replace(/\n/g,"<br>")]}}))}))},t.prototype.searchNovels=function(l,t){return e(this,void 0,void 0,(function(){var e,o,i,r,u=this;return n(this,(function(n){switch(n.label){case 0:return l=encodeURIComponent(l.toLowerCase()),e="".concat(this.apiSite,"novels?page=").concat(t,"&q=").concat(l),[4,(0,a.fetchApi)(e,{headers:{"Cache-Control":"no-cache"}})];case 1:return[4,n.sent().json()];case 2:return o=n.sent(),i=[],null===(r=null==o?void 0:o.novels)||void 0===r||r.forEach((function(e){var n=e.nvl_title,a=u.apiSite+"get-image/"+e.image+"/novels/false",l="novelas/"+e.id+"/"+e.nvl_name+"/";i.push({name:n,cover:a,path:l})})),[2,i]}}))}))},t}();exports.default=new t;
// ===== Parte 2 · Corrección (Tianshuge-Sources/extensions) =====
// Since 1.2.0 the site's old /api is gone. This part reads the new /v1 API and
// opens the sealed chapters with the same public read-session protocol the web
// uses: the session endpoint hands out the AES-GCM key, the chapter endpoint
// hands out the sealed JSON. No account, no paid chapter and none of the hidden
// bulk links are touched.
;(function () {
  'use strict';

  var plugin = exports.default;
  var FilterTypes = require('@libs/filterInputs').FilterTypes;
  var fetchLib = require('@libs/fetch');
  var storage = require('@libs/storage').storage;
  var NovelStatus = require('@libs/novelStatus').NovelStatus;
  var defaultCover = require('@libs/defaultCover').defaultCover;
  var cheerio = require('cheerio');

  var SITE = 'https://www.skynovels.net/';
  var API_ORIGIN = 'https://api.skynovels.net';
  var API = API_ORIGIN + '/v1';
  var PAGE_SIZE = 20;
  var CHAPTER_CACHE_MINUTES = 30;
  var LOCKED_TEXT = '<p>This chapter is locked.</p><p>🔒 Capítulo de pago en la web: se desbloquea allí, o cuando la web lo libere.</p>';
  var ORDER_VALUES = { rating: true, updated: true, created: true, views: true, followers: true, comments: true, chapters: true, title: true };
  var STATUS_VALUES = { All: 'active,inactive,finished', Activa: 'active', Inactiva: 'inactive', Finalizada: 'finished' };
  var ORIGIN_VALUES = { originales: true, inglesas: true, coreanas: true, chinas: true, japonesas: true };

  plugin.version = '1.2.3';
  plugin.filters = {
    order: {
      type: FilterTypes.Picker, label: 'Ordenar por', value: 'rating',
      options: [
        { label: 'Mejor valoradas', value: 'rating' },
        { label: 'Últimos cambios', value: 'updated' },
        { label: 'Más recientes', value: 'created' },
        { label: 'Más leídas', value: 'views' },
        { label: 'Más marcadores', value: 'followers' },
        { label: 'Más comentadas', value: 'comments' },
        { label: 'Más capítulos', value: 'chapters' },
        { label: 'Título Z–A', value: 'title' }
      ]
    },
    direction: {
      type: FilterTypes.Picker, label: 'Dirección', value: 'desc',
      options: [
        { label: 'Descendente', value: 'desc' },
        { label: 'Ascendente', value: 'asc' }
      ]
    },
    status: {
      type: FilterTypes.Picker, label: 'Estado', value: 'All',
      options: [
        { label: 'Todas', value: 'All' }, { label: 'Activa', value: 'Activa' },
        { label: 'Inactiva', value: 'Inactiva' }, { label: 'Finalizada', value: 'Finalizada' }
      ]
    },
    origin: {
      type: FilterTypes.Picker, label: 'Origen', value: 'All',
      options: [
        { label: 'Todos', value: 'All' }, { label: 'Originales SkyNovels', value: 'originales' },
        { label: 'Inglesas', value: 'inglesas' }, { label: 'Coreanas', value: 'coreanas' },
        { label: 'Chinas', value: 'chinas' }, { label: 'Japonesas', value: 'japonesas' }
      ]
    },
    genres: {
      type: FilterTypes.CheckboxGroup, label: 'Géneros', value: [],
      // The site's own genre list, with the ids its filter sends (checked 27/12/2026).
      options: [
        { label: '+18', value: '44' }, { label: 'Acción', value: '9' }, { label: 'Adulto', value: '38' },
        { label: 'Artes marciales', value: '3' }, { label: 'Aventura', value: '2' }, { label: 'BL', value: '40' },
        { label: 'Comedia', value: '7' }, { label: 'Cosas de la Vida', value: '26' }, { label: 'Cultivación', value: '19' },
        { label: 'Drama', value: '8' }, { label: 'Ecchi', value: '21' }, { label: 'Fantasia', value: '4' },
        { label: 'Gender Bender', value: '10' }, { label: 'GL', value: '41' }, { label: 'Harem', value: '12' },
        { label: 'Histórico', value: '32' }, { label: 'Horror', value: '39' }, { label: 'LitRPG', value: '31' },
        { label: 'Maduro', value: '1' }, { label: 'Magia', value: '16' }, { label: 'Misterio', value: '22' },
        { label: 'Mundo Moderno', value: '34' }, { label: 'Musical', value: '42' }, { label: 'Psicológico', value: '27' },
        { label: 'Recuentos de la vida', value: '36' }, { label: 'Reencarnación', value: '23' }, { label: 'Regresión', value: '43' },
        { label: 'Romance', value: '5' }, { label: 'Sci-Fi', value: '17' }, { label: 'Seinen', value: '18' },
        { label: 'Shoujo', value: '33' }, { label: 'Shounen', value: '13' }, { label: 'Sobrenatural', value: '20' },
        { label: 'Supervivencia', value: '25' }, { label: 'Suspenso', value: '35' }, { label: 'Tragedia', value: '14' },
        { label: 'Transmigración', value: '24' }, { label: 'Vida Escolar', value: '29' }, { label: 'Xianxia', value: '6' },
        { label: 'Xuanhuan', value: '11' }, { label: 'Yaoi', value: '30' }, { label: 'Sin genero indicado', value: '37' }
      ]
    }
  };
  plugin.pluginSettings = {
    hideLocked: { value: '', label: 'Ocultar capítulos de pago', type: FilterTypes.Switch }
  };

  // The site marks these characters as copy traps. They are invisible in the
  // browser and must not reach the reader.
  var COPY_ANNOTATION = /\uFFF9[^\uFFFB]*\uFFFB|[\uFFF9-\uFFFB]/g;
  var COPY_SPAN = /<span\b[^>]*\bdata-sky-d\b[^>]*>[\s\S]*?<\/span>/gi;
  var COPY_INVISIBLE = /[\u200B-\u200D\u2060-\u2064\uFEFF]/g;

  function cleanCopy(text) {
    return String(text || '')
      .replace(COPY_ANNOTATION, '')
      .replace(COPY_SPAN, '')
      .replace(COPY_INVISIBLE, '');
  }

  // Markdown helpers kept from the previous version: the site still renders
  // chapter text as Markdown, even when the API labels the block as "text".
  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function inline(text) {
    var kept = [];
    text = text.replace(/\\([\\`*_{}\[\]()#+\-.!>~|])/g, function (_, ch) {
      kept.push(ch);
      return '' + (kept.length - 1) + '';
    });
    text = escapeHtml(text)
      .replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__([^_]+?)__/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>')
      .replace(/(^|[^_\w])_([^_\s][^_]*?)_(?![_\w])/g, '$1<em>$2</em>');
    return text.replace(/(\d+)/g, function (_, i) { return escapeHtml(kept[+i]); });
  }

  var HTML_ENTITIES = {
    nbsp: '\u00a0', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    hellip: '…', mdash: '—', ndash: '–', laquo: '«', raquo: '»',
    ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', iexcl: '¡', iquest: '¿',
    aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ',
    uuml: 'ü', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú',
    Ntilde: 'Ñ', Uuml: 'Ü'
  };

  function decodeEntities(text) {
    return String(text || '').replace(/&(#x[0-9a-f]+|#\d+|[A-Za-z][A-Za-z0-9]+);/gi, function (match, name) {
      if (name.charAt(0) === '#') {
        var code = name.charAt(1).toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
        if (!isFinite(code) || code <= 0 || code > 0x10FFFF) return match;
        if (code <= 0xFFFF) return String.fromCharCode(code);
        code -= 0x10000;
        return String.fromCharCode(0xD800 + (code >> 10), 0xDC00 + (code & 0x3FF));
      }
      return Object.prototype.hasOwnProperty.call(HTML_ENTITIES, name) ? HTML_ENTITIES[name] : match;
    });
  }

  function markdownToHtml(markdown) {
    markdown = decodeEntities(markdown);
    var html = [], paragraph = [], quote = [];
    function block(lines) { return inline(lines.join('\n')).replace(/\n/g, '<br>'); }
    function flush() {
      if (paragraph.length) { html.push('<p>' + block(paragraph) + '</p>'); paragraph = []; }
      if (quote.length) { html.push('<blockquote><p>' + block(quote) + '</p></blockquote>'); quote = []; }
    }
    String(markdown || '').replace(/\r\n?/g, '\n').split('\n').forEach(function (line) {
      var text = line.trim();
      if (!text) { flush(); return; }
      // Scene separators: ***, * * *, ---, ___ — sometimes escaped by the site.
      if (/^(?:\\?[*_\-]\s*){3,}$/.test(text)) { flush(); html.push('<hr>'); return; }
      var heading = /^(#{1,6})\s+(.*)$/.exec(text);
      if (heading) {
        flush();
        var level = Math.max(2, Math.min(6, heading[1].length));
        html.push('<h' + level + '>' + inline(heading[2]) + '</h' + level + '>');
        return;
      }
      var quoted = /^>\s?(.*)$/.exec(text);
      if (quoted) {
        if (paragraph.length) flush();
        quote.push(quoted[1]);
        return;
      }
      if (quote.length) flush();
      paragraph.push(text);
    });
    flush();
    return html.join('\n');
  }

  function markdownToText(markdown) {
    return markdownToHtml(markdown)
      .replace(/<br>/g, '\n')
      .replace(/<hr>/g, '')
      .replace(/<\/(?:p|h\d|blockquote)>/g, '\n\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function markdownImages(html) {
    return String(html).replace(/!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)/g, function (match, alt, url) {
      var safe = safeImageUrl(url.replace(/&amp;/g, '&'));
      if (!safe) return alt;
      return '<img src="' + safe.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" alt="' + alt.replace(/"/g, '&quot;') + '">';
    });
  }

  function renderTextParagraphs(paragraphs) {
    var out = [];
    (paragraphs || []).forEach(function (paragraph) {
      var text = cleanCopy(paragraph).trim();
      if (!text) return;
      var html = markdownToHtml(text);
      if (html) out.push(markdownImages(html));
    });
    return out.join('\n');
  }

  var ALLOWED_TAGS = { p: true, em: true, strong: true, br: true, hr: true, blockquote: true, h2: true, h3: true, h4: true, h5: true, h6: true, img: true };
  var DROP_TAGS = {
    script: true, style: true, noscript: true, iframe: true, form: true, button: true, input: true,
    select: true, textarea: true, label: true, svg: true, canvas: true, video: true, audio: true,
    object: true, embed: true, link: true, meta: true
  };

  function safeImageUrl(src) {
    src = String(src || '').trim();
    if (!src || /^data:/i.test(src)) return '';
    if (src.charAt(0) === '/') {
      return src.indexOf('/v1/media/') === 0 ? API_ORIGIN + src : '';
    }
    if (/^https:\/\//i.test(src)) {
      var host = src.slice(8).split('/')[0].toLowerCase();
      return host === 'skynovels.net' || /\.skynovels\.net$/.test(host) ? src : '';
    }
    if (src.indexOf('v1/media/') === 0) return API_ORIGIN + '/' + src;
    return '';
  }

  function renderHtmlParagraphs(paragraphs) {
    var raw = cleanCopy((paragraphs || []).join('\n'));
    var $ = cheerio.load('<div id="skn-chapter-root">' + raw + '</div>');
    var root = $('#skn-chapter-root');
    root.find('[data-sky-d], [aria-hidden="true"], [hidden]').remove();
    var nodes = root.find('*').toArray().reverse();
    nodes.forEach(function (node) {
      var $el = $(node);
      var tag = String(node.tagName || '').toLowerCase();
      if (DROP_TAGS[tag]) { $el.remove(); return; }
      if (tag === 'b') { $el.replaceWith($('<strong>').append($el.contents())); return; }
      if (tag === 'i') { $el.replaceWith($('<em>').append($el.contents())); return; }
      if (tag === 'img') {
        var src = safeImageUrl($el.attr('src') || $el.attr('data-src') || $el.attr('data-lazy-src') || '');
        if (!src) { $el.remove(); return; }
        var alt = $el.attr('alt') || '';
        var attrs = node.attribs || {};
        Object.keys(attrs).forEach(function (name) { $el.removeAttr(name); });
        $el.attr('src', src);
        if (alt) $el.attr('alt', alt);
        return;
      }
      if (ALLOWED_TAGS[tag]) {
        var allowedAttrs = node.attribs || {};
        Object.keys(allowedAttrs).forEach(function (name) { $el.removeAttr(name); });
        return;
      }
      $el.replaceWith($el.contents());
    });
    return root.html() || '';
  }

  function renderContent(content) {
    if (!content || !Array.isArray(content.paragraphs)) throw new Error('El capítulo de SkyNovels no trae texto.');
    var html = content.format === 'html' ? renderHtmlParagraphs(content.paragraphs) : renderTextParagraphs(content.paragraphs);
    if (!html) throw new Error('El capítulo de SkyNovels no trae texto legible.');
    return html;
  }

  function imageUrl(image) {
    if (!image) return defaultCover;
    image = String(image).trim();
    if (/^https:\/\//i.test(image)) {
      var host = image.slice(8).split('/')[0].toLowerCase();
      return host === 'skynovels.net' || /\.skynovels\.net$/.test(host) ? image : defaultCover;
    }
    var uuid = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.(webp|gif)$/i.exec(image);
    if (uuid) {
      if (uuid[2].toLowerCase() === 'gif') return API_ORIGIN + '/v1/media/a/' + uuid[1];
      return API_ORIGIN + '/v1/media/a/' + uuid[1] + '/w900.webp';
    }
    // The site's own fallback for media names that are not UUIDs.
    return API_ORIGIN + '/v1/media/novels/' + encodeURIComponent(image);
  }

  function statusOf(value) {
    var s = String(value || '').trim().toLowerCase();
    if (s === 'finished' || s === 'completed' || s === 'finalizada') return NovelStatus.Completed;
    if (s === 'inactive' || s === 'inactiva' || s === 'on hiatus' || s === 'onhiatus') return NovelStatus.OnHiatus;
    if (s === 'active' || s === 'activa' || s === 'ongoing') return NovelStatus.Ongoing;
    return NovelStatus.Unknown;
  }

  function chosen(filters, key, fallback) {
    var entry = filters && filters[key];
    return entry && entry.value !== undefined && entry.value !== null ? entry.value : fallback;
  }

  function isOn(value) {
    return value === true || value === 'true' || value === 1 || value === '1';
  }

  function queryString(params) {
    var parts = [];
    Object.keys(params).forEach(function (key) {
      var value = params[key];
      if (value === undefined || value === null || value === '') return;
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)));
    });
    return parts.join('&');
  }

  function apiError(status, body) {
    var code = '';
    var message = '';
    try {
      var data = JSON.parse(body || '');
      if (data) {
        code = String(data.code || (data.error && data.error.code) || '');
        message = String(data.message || (data.error && data.error.message) || '');
      }
    } catch (e) { /* the body is not JSON */ }
    if (status === 401 && code === 'client_required') {
      var verification = new Error('SkyNovels pide verificación; ábrela en la web.');
      verification.status = status;
      verification.code = code;
      verification.retryable = false;
      return verification;
    }
    var error = new Error(message || ('SkyNovels respondió ' + status + (code ? ' (' + code + ')' : '') + '.'));
    error.status = status;
    error.code = code;
    error.retryable = status === 401 || (status === 409 && code !== 'online_seal_off');
    return error;
  }

  function getJson(url) {
    return fetchLib.fetchApi(url).then(function (response) {
      return response.text().then(function (text) {
        if (!response.ok) throw apiError(response.status, text);
        try {
          return JSON.parse(text);
        } catch (e) {
          throw new Error('SkyNovels devolvió una respuesta que no es JSON.');
        }
      });
    });
  }

  function getList(url, page) {
    return fetchLib.fetchApi(url).then(function (response) {
      return response.text().then(function (text) {
        if (response.status === 404 && page > 1) return { items: [] };
        if (!response.ok) throw apiError(response.status, text);
        var data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new Error('SkyNovels devolvió una lista que no es JSON.');
        }
        if (!data || !Array.isArray(data.items)) throw new Error('La web cambió: no se encuentra la lista de novelas.');
        return data;
      });
    });
  }

  function toList(data) {
    var seen = {};
    var novels = [];
    (data.items || []).forEach(function (novel) {
      if (!novel || novel.id == null || !novel.title) throw new Error('La web cambió: novela sin id o título en la lista.');
      var path = 'novelas/' + novel.id + '/' + (novel.slug || '') + '/';
      if (seen[path]) return;
      seen[path] = true;
      novels.push({ name: String(novel.title).trim(), path: path, cover: imageUrl(novel.image) });
    });
    return novels;
  }

  function novelIdOf(path) {
    var parts = String(path || '').split('/').filter(function (part) { return part.length > 0; });
    if (parts.length >= 2 && /^\d+$/.test(parts[1])) return parts[1];
    for (var i = 0; i < parts.length; i++) if (/^\d+$/.test(parts[i])) return parts[i];
    throw new Error('La ruta de la obra no tiene id: ' + path);
  }

  function chapterIdOf(path) {
    var parts = String(path || '').split('/').filter(function (part) { return part.length > 0; });
    if (parts.length >= 4 && parts[0] === 'novelas' && /^\d+$/.test(parts[3])) return parts[3];
    var numbers = [];
    for (var i = 0; i < parts.length; i++) if (/^\d+$/.test(parts[i])) numbers.push(parts[i]);
    if (numbers.length >= 2) return numbers[numbers.length - 1];
    throw new Error('La ruta del capítulo no tiene id: ' + path);
  }

  function absoluteUrl(path) {
    return SITE + String(path || '').replace(/^\/+/, '');
  }

  function isLockedChapter(chapter) {
    if (!chapter) return true;
    if (chapter.is_vip) return true;
    if (chapter.min_tier && String(chapter.min_tier).toLowerCase() !== 'none') return true;
    if (chapter.early_access_until) {
      var until = Date.parse(chapter.early_access_until);
      if (isFinite(until) && until > Date.now()) return true;
    }
    return false;
  }

  function compactChapter(chapter) {
    return {
      id: chapter.id,
      number: chapter.number,
      title: chapter.title,
      index_title: chapter.index_title,
      slug: chapter.slug,
      volume_id: chapter.volume_id,
      is_vip: chapter.is_vip,
      min_tier: chapter.min_tier,
      early_access_until: chapter.early_access_until,
      created_at: chapter.created_at
    };
  }

  // The site repeats parseNovel for each library update; keep the chapter index
  // in storage only while this signature stays the same.
  function chapterSignature(novel) {
    if (!novel || !novel.stats || !novel.edges) return '';
    return [
      novel.stats.chapters,
      novel.stats.last_chapter_at,
      novel.edges.first_chapter_id,
      novel.edges.last_chapter_id,
      novel.edges.last_chapter_number,
      novel.updated_at
    ].join('|');
  }

  // ---------------------------------------------------------------------------
  // Read session and AES-GCM. The web gives every anonymous browser a read
  // session whose key opens the sealed chapter. This is the same protocol; the
  // key is kept only in memory for the life of the extension instance.
  // ---------------------------------------------------------------------------

  var readSession = null;
  var readSessionPromise = null;
  var readKeys = {};
  var readKeyOrder = [];
  var sessionEpoch = 0;

  function invalidateSession() {
    sessionEpoch++;
    readSession = null;
    readSessionPromise = null;
    readKeys = {};
    readKeyOrder = [];
  }

  function cacheReadKey(sessionId, secretId, keyVersion, key, expiresAt) {
    if (!sessionId || !secretId || !key) return;
    var id = sessionId + '|' + secretId + '|' + keyVersion;
    readKeys[id] = { key: key, expiresAt: expiresAt };
    readKeyOrder = readKeyOrder.filter(function (entry) { return entry !== id; });
    readKeyOrder.push(id);
    while (readKeyOrder.length > 4) delete readKeys[readKeyOrder.shift()];
  }

  function ensureSession() {
    if (readSession && readSession.expiresAt > Date.now()) return Promise.resolve(readSession);
    if (readSessionPromise) return readSessionPromise;
    var epoch = ++sessionEpoch;
    var pending = fetchLib.fetchApi(API + '/chapters/key/session', { method: 'POST' })
      .then(function (response) {
        return response.text().then(function (text) {
          if (!response.ok) throw apiError(response.status, text);
          var data;
          try {
            data = JSON.parse(text);
          } catch (e) {
            throw new Error('SkyNovels devolvió una sesión de lectura que no es JSON.');
          }
          if (!data || !data.session_id || !data.key) throw new Error('SkyNovels no devolvió una sesión de lectura válida.');
          var key = b64url(data.key);
          if (key.length !== 32) throw new Error('La clave de lectura de SkyNovels no es AES-256.');
          var expiresIn = Number(data.expires_in);
          if (!isFinite(expiresIn) || expiresIn <= 0) expiresIn = 1800;
          return {
            id: String(data.session_id),
            key: key,
            secretId: data.secret_id == null ? '' : String(data.secret_id),
            keyVersion: Number(data.key_version),
            expiresAt: Date.now() + Math.max(60000, expiresIn * 1000 - 60000)
          };
        });
      });
    readSessionPromise = pending.then(function (session) {
      if (epoch !== sessionEpoch) return session;
      readSession = session;
      cacheReadKey(session.id, session.secretId, session.keyVersion, session.key, session.expiresAt);
      readSessionPromise = null;
      return session;
    }, function (error) {
      if (epoch === sessionEpoch) readSessionPromise = null;
      throw error;
    });
    return readSessionPromise;
  }

  function getReadKey(session, sealed) {
    var secretId = sealed.secret_id == null ? '' : String(sealed.secret_id);
    var keyVersion = Number(sealed.key_version);
    if (!secretId) throw new Error('El capítulo de SkyNovels no indica su clave de lectura.');
    if (secretId === session.secretId && keyVersion === session.keyVersion) return Promise.resolve(session.key);
    var cacheId = session.id + '|' + secretId + '|' + keyVersion;
    var cached = readKeys[cacheId];
    if (cached && cached.expiresAt > Date.now()) return Promise.resolve(cached.key);
    return fetchLib.fetchApi(API + '/chapters/key?secret_id=' + encodeURIComponent(secretId), {
      headers: { 'X-Sky-Read-Session': session.id }
    }).then(function (response) {
      return response.text().then(function (text) {
        if (!response.ok) throw apiError(response.status, text);
        var data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new Error('SkyNovels devolvió una clave que no es JSON.');
        }
        if (!data || !data.key) throw new Error('SkyNovels no devolvió la clave de este capítulo.');
        if (data.key_version !== undefined && data.key_version !== null && Number(data.key_version) !== keyVersion) {
          var mismatch = new Error('SkyNovels cambió la clave de este capítulo; reintenta.');
          mismatch.retryable = true;
          throw mismatch;
        }
        var key = b64url(data.key);
        if (key.length !== 32) throw new Error('La clave de SkyNovels no es AES-256.');
        var expiresIn = Number(data.expires_in);
        if (!isFinite(expiresIn) || expiresIn <= 0) expiresIn = 1800;
        cacheReadKey(session.id, secretId, keyVersion, key, Date.now() + Math.max(60000, expiresIn * 1000 - 60000));
        return key;
      });
    });
  }

  function requestChapter(chapterId, session) {
    var headers = {};
    if (session) {
      headers['X-Sky-Content'] = 'a256gcm.1';
      headers['X-Sky-Read-Session'] = session.id;
    }
    return fetchLib.fetchApi(API + '/chapters/' + encodeURIComponent(chapterId), { headers: headers })
      .then(function (response) {
        return response.text().then(function (text) {
          if (response.status === 404) throw new Error('SkyNovels no encontró este capítulo.');
          if (!response.ok) throw apiError(response.status, text);
          var data;
          try {
            data = JSON.parse(text);
          } catch (e) {
            throw new Error('SkyNovels devolvió un capítulo que no es JSON.');
          }
          if (!data || data.id == null) throw new Error('La web cambió: no se encuentra el capítulo.');
          return data;
        });
      });
  }

  function decryptSealedChapter(chapter, session) {
    var sealed = chapter.sealed;
    if (!sealed || Number(sealed.v) !== 1 || String(sealed.alg) !== 'A256GCM') {
      throw new Error('SkyNovels usa un sellado de capítulo desconocido.');
    }
    return getReadKey(session, sealed).then(function (key) {
      var nonce = b64url(sealed.nonce);
      var payload = b64url(sealed.ct);
      var aad = utf8Bytes('sky:rd:v1:s' + session.id + ':' + chapter.id + ':' + sealed.key_version);
      var plain;
      try {
        plain = decryptGcm(key, nonce, payload, aad);
      } catch (e) {
        var error = new Error('No se pudo abrir el capítulo de SkyNovels.');
        error.retryable = true;
        throw error;
      }
      var data;
      try {
        data = JSON.parse(utf8Text(plain));
      } catch (e) {
        throw new Error('El capítulo de SkyNovels no trae texto legible.');
      }
      if (!data || !data.content) throw new Error('El capítulo de SkyNovels no trae texto.');
      return data.content;
    });
  }

  // AES-256-GCM written from the FIPS 197 / SP 800-38D definitions. WebCrypto
  // is not part of the plugin sandbox; this keeps the protocol self-contained.
  var SBOX = new Uint8Array([
    0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
    0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
    0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
    0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
    0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
    0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
    0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
    0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
    0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
    0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
    0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
    0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
    0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
    0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
    0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
    0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
  ]);

  function xtime(x) {
    return ((x << 1) ^ ((x & 0x80) ? 0x1b : 0)) & 0xff;
  }

  function expandKey(key) {
    if (!key || key.length !== 32) throw new Error('AES-256 necesita 32 bytes.');
    var w = new Uint8Array(240);
    for (var i = 0; i < 32; i++) w[i] = key[i];
    var rcon = 1;
    for (var i = 8; i < 60; i++) {
      var o = i * 4;
      var t0 = w[o - 4], t1 = w[o - 3], t2 = w[o - 2], t3 = w[o - 1];
      if (i % 8 === 0) {
        var tmp = t0;
        t0 = SBOX[t1] ^ rcon;
        t1 = SBOX[t2];
        t2 = SBOX[t3];
        t3 = SBOX[tmp];
        rcon = xtime(rcon);
      } else if (i % 8 === 4) {
        t0 = SBOX[t0];
        t1 = SBOX[t1];
        t2 = SBOX[t2];
        t3 = SBOX[t3];
      }
      w[o] = w[o - 32] ^ t0;
      w[o + 1] = w[o - 31] ^ t1;
      w[o + 2] = w[o - 30] ^ t2;
      w[o + 3] = w[o - 29] ^ t3;
    }
    return w;
  }

  function encryptBlock(block, roundKey) {
    var s = new Uint8Array(16);
    for (var i = 0; i < 16; i++) s[i] = block[i];
    for (var i = 0; i < 16; i++) s[i] ^= roundKey[i];
    for (var round = 1; round <= 14; round++) {
      for (var i = 0; i < 16; i++) s[i] = SBOX[s[i]];
      var t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;
      t = s[2]; s[2] = s[10]; s[10] = t;
      t = s[6]; s[6] = s[14]; s[14] = t;
      t = s[3]; s[3] = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = t;
      if (round !== 14) {
        for (var c = 0; c < 4; c++) {
          var o = c * 4;
          var a = s[o], b = s[o + 1], c2 = s[o + 2], d = s[o + 3];
          var all = a ^ b ^ c2 ^ d;
          s[o] = a ^ all ^ xtime(a ^ b);
          s[o + 1] = b ^ all ^ xtime(b ^ c2);
          s[o + 2] = c2 ^ all ^ xtime(c2 ^ d);
          s[o + 3] = d ^ all ^ xtime(d ^ a);
        }
      }
      var k = round * 16;
      for (var i = 0; i < 16; i++) s[i] ^= roundKey[k + i];
    }
    return s;
  }

  function gfMul(x, y) {
    var z = new Uint8Array(16);
    var v = new Uint8Array(16);
    for (var i = 0; i < 16; i++) v[i] = y[i];
    for (var i = 0; i < 128; i++) {
      if ((x[i >> 3] >> (7 - (i & 7))) & 1) {
        for (var j = 0; j < 16; j++) z[j] ^= v[j];
      }
      var lsb = v[15] & 1;
      for (var j = 15; j > 0; j--) v[j] = ((v[j] >> 1) | ((v[j - 1] & 1) << 7)) & 0xff;
      v[0] >>= 1;
      if (lsb) v[0] ^= 0xe1;
    }
    return z;
  }

  function putLength(buffer, offset, bits) {
    var high = Math.floor(bits / 4294967296);
    var low = bits % 4294967296;
    buffer[offset] = (high >>> 24) & 0xff;
    buffer[offset + 1] = (high >>> 16) & 0xff;
    buffer[offset + 2] = (high >>> 8) & 0xff;
    buffer[offset + 3] = high & 0xff;
    buffer[offset + 4] = (low >>> 24) & 0xff;
    buffer[offset + 5] = (low >>> 16) & 0xff;
    buffer[offset + 6] = (low >>> 8) & 0xff;
    buffer[offset + 7] = low & 0xff;
  }

  function ghash(h, aad, ciphertext) {
    var y = new Uint8Array(16);
    function process(block) {
      for (var i = 0; i < 16; i++) y[i] ^= block[i];
      y = gfMul(y, h);
    }
    var i;
    for (i = 0; i < aad.length; i += 16) {
      var block = new Uint8Array(16);
      block.set(aad.subarray(i, Math.min(i + 16, aad.length)));
      process(block);
    }
    for (i = 0; i < ciphertext.length; i += 16) {
      var block = new Uint8Array(16);
      block.set(ciphertext.subarray(i, Math.min(i + 16, ciphertext.length)));
      process(block);
    }
    var lengths = new Uint8Array(16);
    putLength(lengths, 0, aad.length * 8);
    putLength(lengths, 8, ciphertext.length * 8);
    process(lengths);
    return y;
  }

  function incrementCounter(counter) {
    for (var i = 15; i >= 12; i--) {
      counter[i] = (counter[i] + 1) & 0xff;
      if (counter[i] !== 0) break;
    }
  }

  function decryptGcm(key, nonce, ciphertext, aad) {
    if (!key || key.length !== 32) throw new Error('Clave AES-256 inválida.');
    if (!nonce || nonce.length !== 12) throw new Error('Nonce GCM inválido.');
    if (!ciphertext || ciphertext.length < 16) throw new Error('Texto cifrado GCM incompleto.');
    var roundKey = expandKey(key);
    var hashSubkey = encryptBlock(new Uint8Array(16), roundKey);
    var data = ciphertext.subarray(0, ciphertext.length - 16);
    var tag = ciphertext.subarray(ciphertext.length - 16);
    var j0 = new Uint8Array(16);
    for (var i = 0; i < 12; i++) j0[i] = nonce[i];
    j0[15] = 1;
    var mask = ghash(hashSubkey, aad, data);
    var encryptedJ0 = encryptBlock(j0, roundKey);
    var bad = 0;
    for (var i = 0; i < 16; i++) bad |= (encryptedJ0[i] ^ mask[i]) ^ tag[i];
    if (bad !== 0) throw new Error('La etiqueta GCM no coincide.');
    var out = new Uint8Array(data.length);
    var counter = new Uint8Array(j0);
    for (var offset = 0; offset < data.length; offset += 16) {
      incrementCounter(counter);
      var stream = encryptBlock(counter, roundKey);
      for (var j = 0; j < 16 && offset + j < data.length; j++) out[offset + j] = data[offset + j] ^ stream[j];
    }
    return out;
  }

  var B64URL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  function b64url(value) {
    var s = String(value || '').replace(/=+$/, '');
    if (s.length % 4 === 1) throw new Error('Base64 inválido.');
    var out = new Uint8Array(Math.floor(s.length * 3 / 4));
    var acc = 0, bits = 0, count = 0;
    for (var i = 0; i < s.length; i++) {
      var digit = B64URL.indexOf(s.charAt(i));
      if (digit < 0) throw new Error('Base64 inválido.');
      acc = (acc << 6) | digit;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[count++] = (acc >> bits) & 0xff;
        acc &= (1 << bits) - 1;
      }
    }
    return out.subarray(0, count);
  }

  function utf8Bytes(text) {
    var s = String(text || '');
    var bytes = [];
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code >= 0xD800 && code <= 0xDBFF && i + 1 < s.length) {
        var next = s.charCodeAt(i + 1);
        if (next >= 0xDC00 && next <= 0xDFFF) {
          code = 0x10000 + ((code - 0xD800) << 10) + (next - 0xDC00);
          i++;
        }
      }
      if (code < 0x80) {
        bytes.push(code);
      } else if (code < 0x800) {
        bytes.push(0xC0 | (code >> 6), 0x80 | (code & 0x3F));
      } else if (code < 0x10000) {
        bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F));
      } else {
        bytes.push(0xF0 | (code >> 18), 0x80 | ((code >> 12) & 0x3F),
          0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F));
      }
    }
    return new Uint8Array(bytes);
  }

  function utf8Text(bytes) {
    var out = '';
    var i = 0;
    while (i < bytes.length) {
      var b = bytes[i++];
      var code;
      if (b < 0x80) {
        code = b;
      } else if ((b & 0xE0) === 0xC0) {
        code = ((b & 0x1F) << 6) | (bytes[i++] & 0x3F);
      } else if ((b & 0xF0) === 0xE0) {
        code = ((b & 0x0F) << 12) | ((bytes[i++] & 0x3F) << 6) | (bytes[i++] & 0x3F);
      } else {
        code = ((b & 0x07) << 18) | ((bytes[i++] & 0x3F) << 12) |
          ((bytes[i++] & 0x3F) << 6) | (bytes[i++] & 0x3F);
      }
      if (code > 0xFFFF) {
        code -= 0x10000;
        out += String.fromCharCode(0xD800 + (code >> 10), 0xDC00 + (code & 0x3FF));
      } else {
        out += String.fromCharCode(code);
      }
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // Public plugin API.
  // ---------------------------------------------------------------------------

  plugin.popularNovels = function (page, options) {
    page = Math.max(1, parseInt(page, 10) || 1);
    options = options || {};
    var filters = options.filters || {};
    var order = options.showLatestNovels ? 'updated' : String(chosen(filters, 'order', 'rating'));
    var direction = options.showLatestNovels ? 'desc' : String(chosen(filters, 'direction', 'desc')).toLowerCase();
    if (!ORDER_VALUES[order]) order = 'rating';
    if (direction !== 'asc') direction = 'desc';
    var status = String(chosen(filters, 'status', 'All'));
    var origin = String(chosen(filters, 'origin', 'All'));
    var genres = chosen(filters, 'genres', []);
    var params = {
      fields: 'card',
      page: page,
      limit: PAGE_SIZE,
      order: order,
      direction: direction,
      status: STATUS_VALUES[status] || STATUS_VALUES.All
    };
    if (origin && origin !== 'All' && origin !== 'Todos' && ORIGIN_VALUES[origin]) params.origin = origin;
    if (Array.isArray(genres) && genres.length) {
      var ids = genres.map(function (genre) { return String(genre); }).filter(function (genre) { return /^\d+$/.test(genre); });
      if (ids.length) params.genres = ids.join(',');
    }
    return getList(API + '/novels?' + queryString(params), page).then(toList);
  };

  plugin.searchNovels = function (searchTerm, page) {
    page = Math.max(1, parseInt(page, 10) || 1);
    var params = {
      fields: 'card',
      page: page,
      limit: PAGE_SIZE,
      q: String(searchTerm || '').trim(),
      order: 'updated',
      direction: 'desc',
      status: STATUS_VALUES.All
    };
    return getList(API + '/novels?' + queryString(params), page).then(toList);
  };

  plugin.parseNovel = function (novelPath) {
    var novelId = novelIdOf(novelPath);
    var detailUrl = API + '/novels/' + encodeURIComponent(novelId) + '?include=stats,volumes,edges';
    var chaptersUrl = API + '/novels/' + encodeURIComponent(novelId) + '/chapters';
    // Warm the read session while the index loads. If it fails, the index still
    // works and the chapter open retries it lazily.
    var warm = ensureSession().catch(function () { return null; });
    return getJson(detailUrl).then(function (novel) {
      if (!novel || novel.id == null) throw new Error('La web cambió: no se encuentra la ficha de la obra.');
      var signature = chapterSignature(novel);
      var cacheKey = 'skynovels:chapters:v1:' + novelId;
      var cached = null;
      if (signature) {
        try {
          cached = storage.get(cacheKey);
        } catch (e) {
          cached = null;
        }
      }
      var chaptersPromise;
      if (cached && cached.signature === signature && Array.isArray(cached.chapters)) {
        chaptersPromise = Promise.resolve(cached.chapters);
      } else {
        chaptersPromise = getJson(chaptersUrl).then(function (raw) {
          if (!Array.isArray(raw)) throw new Error('La web cambió: no se encuentra el índice de capítulos.');
          var compact = raw.map(compactChapter);
          if (signature) {
            try {
              storage.set(cacheKey, { signature: signature, chapters: compact },
                Date.now() + CHAPTER_CACHE_MINUTES * 60 * 1000);
            } catch (e) { /* the cache is optional */ }
          }
          return compact;
        });
      }
      return Promise.all([chaptersPromise, warm]).then(function (results) {
        var rawChapters = results[0];
        if (!Array.isArray(rawChapters)) throw new Error('La web cambió: no se encuentra el índice de capítulos.');
        var chapters = rawChapters.slice().sort(function (a, b) {
          var an = Number(a.number), bn = Number(b.number);
          if (isFinite(an) && isFinite(bn) && an !== bn) return an - bn;
          return (Number(a.id) || 0) - (Number(b.id) || 0);
        });
        var volumes = Array.isArray(novel.volumes) ? novel.volumes : [];
        var volumeTitles = {};
        volumes.forEach(function (volume) {
          if (volume && volume.id != null) volumeTitles[volume.id] = volume.title || '';
        });
        var groupVolumes = volumes.length > 1;
        var hideLocked = isOn(storage.get('hideLocked'));
        var base = String(novelPath).replace(/\/+$/, '') + '/';
        var list = [];
        chapters.forEach(function (chapter, index) {
          if (!chapter || chapter.id == null) throw new Error('La web cambió: el índice trae un capítulo sin id.');
          var locked = isLockedChapter(chapter);
          if (locked && hideLocked) return;
          var title = String(chapter.index_title || chapter.title || ('Capítulo ' + (chapter.number || (index + 1)))).trim();
          var entry = {
            name: (locked ? '🔒 ' : '') + title,
            path: base + chapter.id + '/' + (chapter.slug || ''),
            releaseTime: chapter.created_at || '',
            chapterNumber: index + 1
          };
          if (groupVolumes && chapter.volume_id != null && volumeTitles[chapter.volume_id]) entry.page = volumeTitles[chapter.volume_id];
          list.push(entry);
        });
        var synopsis = markdownToText(novel.synopsis || '');
        var alt = novel.alternative_titles;
        if (Array.isArray(alt)) alt = alt.join(', ');
        alt = alt ? markdownToText(String(alt)) : '';
        if (alt) synopsis += (synopsis ? '\n\n' : '') + 'Otros títulos: ' + alt;
        // Temporary version marker: the app's chapter fallback shows this
        // synopsis, so it tells whether the new extension file is loaded.
        synopsis = '[SkyNovels 1.2.3] ' + synopsis;
        return {
          path: novelPath,
          name: String(novel.title || 'Sin título').trim(),
          cover: imageUrl(novel.image),
          author: novel.writer || '',
          genres: (novel.genres || []).map(function (genre) { return genre.name; }).join(','),
          status: statusOf(novel.status),
          summary: synopsis,
          chapters: list
        };
      });
    });
  };

  plugin.parseChapter = function (chapterPath) {
    function wrap(html) {
      return '<div class="chapter-content">' + html + '</div>';
    }

    function failure(error) {
      // The app's reader falls back to the novel synopsis when this rejects, so
      // expose the exact cause inside the chapter while the app side is checked.
      var detail = String((error && (error.message || error)) || 'Error desconocido');
      if (error && error.status) detail += ' (HTTP ' + error.status + (error.code ? ' ' + error.code : '') + ')';
      else if (error && error.code) detail += ' (' + error.code + ')';
      var trace = error && error.stack ? escapeHtml(String(error.stack)).replace(/\n/g, '<br>') : '';
      return wrap(
        '<h2>SkyNovels 1.2.3 no pudo cargar este capítulo</h2>' +
        '<p>Si estás viendo este aviso dentro del lector, la app está ejecutando la extensión 1.2.3 y el capítulo falló antes de mostrar el texto. Si en su lugar ves la sinopsis de la novela, la app no está usando el resultado de parseChapter.</p>' +
        '<p><strong>Capítulo:</strong> ' + escapeHtml(String(chapterPath || '')) + '</p>' +
        '<p><strong>Error:</strong> ' + escapeHtml(detail) + '</p>' +
        (trace ? '<p><strong>Detalle:</strong> ' + trace + '</p>' : '') +
        '<p>Qué significa: «no entregó el texto» = la petición del capítulo no llevó las cabeceras de lectura; «no devolvió una sesión» = falló el POST de sesión; «no se pudo abrir» = la clave no coincide con el capítulo; «pide verificación» = la web pide captcha.</p>' +
        '<p>El protocolo de lectura usa POST a /v1/chapters/key/session, guarda el session_id y envía X-Sky-Content: a256gcm.1 con X-Sky-Read-Session en el GET del capítulo. Después descifra con AES-256-GCM. Si la app no admite POST o cabeceras personalizadas, este paso falla.</p>' +
        '<p>Este aviso es temporal para diagnosticar el lector. El texto real del capítulo existe en la web; si ves la sinopsis en lugar de este mensaje, la app no está usando el resultado de parseChapter o lo está reemplazando por el resumen de la obra.</p>'
      );
    }

    var chapterId;
    try {
      chapterId = chapterIdOf(chapterPath);
    } catch (error) {
      return Promise.resolve(failure(error));
    }

    function finish(chapter, session) {
      if (chapter.locked) return LOCKED_TEXT;
      if (chapter.content) return wrap(renderContent(chapter.content));
      if (chapter.sealed) {
        if (!session) throw new Error('SkyNovels sella este capítulo y no se pudo preparar la lectura.');
        return decryptSealedChapter(chapter, session).then(function (content) {
          return wrap(renderContent(content));
        });
      }
      if (chapter.withheld) {
        var error = new Error('SkyNovels no entregó el texto de este capítulo.');
        error.retryable = true;
        throw error;
      }
      throw new Error('SkyNovels no entregó el texto de este capítulo.');
    }

    function readWithSession() {
      return ensureSession().then(function (session) {
        return requestChapter(chapterId, session).then(function (chapter) {
          return finish(chapter, session);
        });
      });
    }

    function readWithoutSession() {
      return requestChapter(chapterId, null).then(function (chapter) {
        if (chapter.locked) return LOCKED_TEXT;
        if (chapter.content) return wrap(renderContent(chapter.content));
        if (chapter.sealed) throw new Error('SkyNovels sella este capítulo y no se pudo preparar la lectura.');
        if (chapter.withheld) throw new Error('SkyNovels no permite leer este capítulo fuera de su web.');
        throw new Error('SkyNovels no entregó el texto de este capítulo.');
      });
    }

    return readWithSession().catch(function (error) {
      if (error && error.code === 'online_seal_off') return readWithoutSession();
      if (!error || !error.retryable) throw error;
      invalidateSession();
      return readWithSession();
    }).catch(failure);
  };

  plugin.resolveUrl = function (path) {
    return absoluteUrl(path);
  };
})();

// The official Part 1 exports its own instance. Keep that instance and end the
// file with the constructor call the workshop expects.
function Plugin() {
  return exports.default;
}
exports.default = new Plugin();
