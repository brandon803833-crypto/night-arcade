const grid=document.getElementById("game-grid");
const search=document.getElementById("search");
const count=document.getElementById("game-count");
const empty=document.getElementById("empty-state");
const player=document.getElementById("player");
const frame=document.getElementById("game-frame");
const playerTitle=document.getElementById("player-title");
const openNewTab=document.getElementById("open-new-tab");
let activeCategory="All";

function render(){
  const term=search.value.trim().toLowerCase();
  const games=(Array.isArray(GAMES)?GAMES:[]).filter(g=>{
    const matchesCategory=activeCategory==="All"||g.category===activeCategory;
    const matchesText=[g.title,g.description,g.category].join(" ").toLowerCase().includes(term);
    return matchesCategory&&matchesText;
  });
  grid.innerHTML="";
  count.textContent=games.length;
  empty.hidden=games.length!==0;
  games.forEach(game=>{
    const card=document.createElement("button");
    card.className="game-card";
    card.type="button";
    const art=document.createElement("div");art.className="game-art";art.textContent=game.icon||"🎮";
    const info=document.createElement("div");info.className="game-info";
    const title=document.createElement("div");title.className="game-title";title.textContent=game.title||"Untitled game";
    const desc=document.createElement("div");desc.className="game-description";desc.textContent=game.description||"Click to play.";
    const meta=document.createElement("div");meta.className="game-meta";
    const tag=document.createElement("span");tag.className="tag";tag.textContent=game.category||"Other";
    const play=document.createElement("span");play.className="play-label";play.textContent="PLAY →";
    meta.append(tag,play);info.append(title,desc,meta);card.append(art,info);
    card.addEventListener("click",()=>launch(game));
    grid.append(card);
  });
}
function launch(game){
  if(!game.file)return;
  const url=new URL(game.file,document.baseURI);
  frame.src=url.href;playerTitle.textContent=game.title||"Now playing";
  openNewTab.href=url.href;player.hidden=false;document.body.style.overflow="hidden";
}
function closePlayer(){player.hidden=true;frame.src="about:blank";document.body.style.overflow="";}
document.getElementById("close-player").addEventListener("click",closePlayer);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!player.hidden)closePlayer()});
search.addEventListener("input",render);
document.getElementById("filters").addEventListener("click",e=>{
  const button=e.target.closest("button[data-category]");if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
  render();
});
render();
