// This script also runs on the standalone handbook and basic board.
// Never redirect a self-hosted copy, an offline browser, or a turn in progress.
(() => {
  const {hostname, protocol, pathname, hash, search} = location;
  const domain = 'https://pebblesays.xyz';
  const alias = hostname === 'www.pebblesays.xyz' ||
    hostname === 'pebble-talk-3boards.ardhin23.chatgpt.site';
  if (!alias || protocol !== 'https:' || !navigator.onLine ||
      new URLSearchParams(search).get('local') === '1') return;
  const paths = ['/', '/index.html','/handbook.html','/handbook','/basic.html','/basic'];
  if (!paths.includes(pathname)) return;
  let cancelled = false;
  function cancel(){ cancelled = true; }
  for (const event of ['keydown','pointerdown','input','pagehide','touchstart'])
    addEventListener(event,cancel,{once:true,capture:true});
  setTimeout(cancel,4500);
  // Probe a distinctive, inert asset before leaving a working origin. No
  // message content, URL parameters or referrer are copied by the app.
  const image = new Image();
  image.referrerPolicy='no-referrer';
  image.onload=()=>{
    if(cancelled || image.naturalWidth!==137 || image.naturalHeight!==43) return;
    const dest = new URL(pathname === '/index.html' ? '/' : pathname,domain);
    if(/^#[a-z0-9-]+$/i.test(hash))dest.hash=hash;
    location.replace(dest.href);
  };
  image.src=domain+'/pebble-ready-v4.svg';
})();
