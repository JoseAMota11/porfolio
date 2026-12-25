// Same rule as the ring: it only marks tiles before the first paint, so on a
// slow connection the finished chain stays as it is.
// Each piece is one turn: the tile of a project on large screens (the last one
// also brings the tile that closes the chain) or the next tile on small ones.
// After them, the tile of each job and of each featured certificate.
// The observed area has no top, so a tile that was jumped over counts as
// reached, and it is simply put in place.
// Switching language replaces the page. The hero then leaves the observed area,
// which is the sign to leave the old chain finished in case it comes back.
const SCRIPT = `try{
const key="chain-played";
const played=Number(sessionStorage.getItem(key));
const pieces=[...document.querySelectorAll(".chain-run,.chain-strip,.job-tile,.certificate-hand .certificate")].filter((piece)=>piece.getClientRects().length);
const hero=document.querySelector(".hero");
if(hero&&played<pieces.length&&!performance.getEntriesByType("paint").length&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
const done=(piece)=>piece.removeAttribute("data-chain");
let free=0;
const observer=new IntersectionObserver((entries)=>{
for(const {target,isIntersecting,boundingClientRect} of entries){
if(target===hero){
if(!isIntersecting){observer.disconnect();pieces.forEach(done);sessionStorage.setItem(key,pieces.length)}
continue}
if(!isIntersecting)continue;
observer.unobserve(target);
sessionStorage.setItem(key,pieces.indexOf(target)+1);
if(boundingClientRect.top<0){done(target);continue}
const now=performance.now();
const start=Math.max(now,free);
free=start+200;
target.style.setProperty("--wait",start-now+"ms");
target.setAttribute("data-chain","playing");
Promise.allSettled(target.getAnimations({subtree:true}).map(({finished})=>finished)).then(()=>done(target))}
},{rootMargin:"99999px 0px -8% 0px"});
observer.observe(hero);
pieces.slice(played).forEach((piece)=>{piece.setAttribute("data-chain","waiting");observer.observe(piece)})}
}catch{}`;

/**
 * Plays the tiles of projects, jobs and featured certificates one by one as the
 * visitor reaches them, once per visit. Without scripts or storage they are
 * simply there.
 *
 * It is an inline script at the end of the body for the reasons explained in
 * RingEntrance.
 */
export function ChainEntrance() {
  return <div hidden dangerouslySetInnerHTML={{ __html: `<script>${SCRIPT}</script>` }} />;
}
