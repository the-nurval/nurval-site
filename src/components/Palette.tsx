/*
 * Preview of the "colour" design variant, for comparison (03.12).
 * `?palette=color` turns it on, `?palette=one` back off; the choice is kept for the tab.
 * An inline script (not an effect) so the page is painted in the right variant from the start.
 */
const SCRIPT = `try{var v=new URLSearchParams(location.search).get("palette");if(v)sessionStorage.setItem("palette",v);else v=sessionStorage.getItem("palette");if(v==="color")document.documentElement.dataset.palette="color";else delete document.documentElement.dataset.palette}catch(e){}`;

export function Palette() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
