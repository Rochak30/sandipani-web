/**
 * When the site may move. Motion is one decision, made once before the first
 * paint by MOTION_GATE (inlined in the page head) and read everywhere else:
 * `<html data-motion="rich">` only when the visitor hasn't asked for reduced
 * motion, isn't on Save-Data or a 2G connection, and the phone has more than
 * 2 GB of memory and 2 cores. Otherwise "off": the finished page, still.
 * CSS hides or offsets things only under [data-motion='rich'], so without
 * JavaScript everything shows. (The owner's rule: lively and premium, never heavy.)
 */
export const MOTION_GATE = `(function(){try{var d=document.documentElement,n=navigator,c=n.connection||{},lite=!!c.saveData||/(^|-)2g$/.test(c.effectiveType||'')||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2),reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches,rich=!(reduce||lite);d.setAttribute('data-motion',rich?'rich':'off');try{if(rich&&location.pathname==='/'&&!sessionStorage.getItem('intro-seen')){d.setAttribute('data-intro','first');sessionStorage.setItem('intro-seen','1');}}catch(e){}var still=function(e){if(!rich&&e.viewTransition)e.viewTransition.skipTransition();};window.addEventListener('pageswap',still);window.addEventListener('pagereveal',still);}catch(e){}})();`;

/** Browser-only: call from effects or event handlers, never during render. */
export function reducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

/** Save-Data, a slow connection, or a phone with little memory or few cores. */
export function liteDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { connection?: NetworkInformationLike; deviceMemory?: number };
  const c = nav.connection;
  if (c?.saveData) return true;
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return true;
  return false;
}

/** Rich motion: the gate's answer, or the same test when the gate hasn't run. */
export function richMotion(): boolean {
  if (typeof document === 'undefined') return false;
  const gate = document.documentElement.getAttribute('data-motion');
  if (gate) return gate === 'rich' && !reducedMotion();
  return !reducedMotion() && !liteDevice();
}
