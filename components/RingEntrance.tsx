// Normally runs before the first paint. On a slow connection the ring may be on
// screen already, and then it stays: tiles never vanish to drop again.
// The mark goes away with the last tile. Otherwise they would drop twice when
// the page is hidden and shown again, as when switching language.
const SCRIPT = `try{
const ring=document.querySelector(".ring-loop");
if(ring&&!sessionStorage.getItem("ring-entrance")&&!performance.getEntriesByType("paint").length&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
sessionStorage.setItem("ring-entrance","done");
const finish=()=>ring.removeAttribute("data-entrance");
ring.addEventListener("animationcancel",finish);
ring.addEventListener("animationend",(event)=>{
if(event.target.closest("li")===ring.querySelector("li:last-child"))finish()});
ring.setAttribute("data-entrance","")}
}catch{}`;

/**
 * Marks the hero ring for its entrance, once per visit. Without scripts or
 * storage nothing is marked, and the ring is simply there.
 *
 * It goes last in the body. Inline scripts wait for the stylesheet, so further
 * up it would stop the parser, delay the LCP and shift a half-parsed hero.
 *
 * It is written as HTML because React warns about script elements rendered on
 * the client, where this one must not run anyway.
 */
export function RingEntrance() {
  return <div hidden dangerouslySetInnerHTML={{ __html: `<script>${SCRIPT}</script>` }} />;
}
