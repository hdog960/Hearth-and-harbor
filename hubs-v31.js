/* Hearth & Harbor v3.1 — tidy hub screens.
 * Every feature now lives in exactly one hub (Home, People, Family, Collect, Journal, Menu)
 * shown as compact two-column cards instead of long button lists. Pure rendering helpers:
 * game.js supplies the data, so no save data or feature logic lives here. */
(function(root){'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HUBS={
 'hub-home':{icon:'🏡',name:'Home'},
 'hub-household':{icon:'🧺',name:'Household'},
 'hub-people':{icon:'💌',name:'People'},
 'hub-family':{icon:'🌱',name:'Family'},
 'hub-album':{icon:'📔',name:'Family Album'},
 'hub-collect':{icon:'🦋',name:'Collect'},
 'hub-journal':{icon:'📜',name:'Journal'},
 'hub-menu':{icon:'⚙️',name:'Menu'}
};
const isHub=kind=>Object.prototype.hasOwnProperty.call(HUBS,kind);
function card(c){
 if(!c||c.hidden)return '';
 return '<button class="hub-card'+(c.wide?' wide':'')+(c.dim?' dim':'')+'" data-act="'+esc(c.act)+'"'+(c.id!==undefined?' data-id="'+esc(c.id)+'"':'')+'>'+
  '<span class="hub-icon" aria-hidden="true">'+c.icon+'</span><span class="hub-text"><b>'+esc(c.label)+'</b>'+(c.note?'<small>'+esc(c.note)+'</small>':'')+'</span>'+
  (c.badge?'<em class="hub-badge">'+esc(c.badge)+'</em>':'')+'</button>';
}
function section(title,cards,extra=''){
 const body=(cards||[]).map(card).join('');
 if(!body&&!extra)return '';
 return '<section class="hub-section">'+(title?'<h3>'+esc(title)+'</h3>':'')+(body?'<div class="hub-grid">'+body+'</div>':'')+extra+'</section>';
}
function page(kind,{title,intro='',sections=[],top='',bottom=''}={}){
 const h=HUBS[kind]||{icon:'✿',name:title};
 return '<div class="hub" data-hub="'+esc(kind)+'"><header class="hub-head"><span class="hub-emblem" aria-hidden="true">'+h.icon+'</span><div><h2>'+esc(title||h.name)+'</h2>'+(intro?'<p>'+esc(intro)+'</p>':'')+'</div></header>'+top+sections.join('')+bottom+'</div>';
}
function back(kind){const h=HUBS[kind];return h?'<button class="hub-back" data-act="hub-back" data-id="'+esc(kind)+'">‹ '+esc(h.name)+'</button>':''}
root.HearthHubs={HUBS,isHub,card,section,page,back,esc};
})(window);
