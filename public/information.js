// Public identifiers only. Leave unverified services disabled.
(() => {
  const measurementId = "G-NN4XHK1P1T";
  const coffeeHandle = "";
  const sponsorsActive = false;
  const routes = ["/about", "/about.html", "/handbook", "/handbook.html"];
  const {origin, pathname} = location;
  if (origin !== "https://pebblesays.xyz" || !routes.includes(pathname)) return;
  const funding = document.getElementById("funding");
  function link(label, url) {
    const a = document.createElement("a");
    a.href=url; a.textContent=label; a.rel="noreferrer noopener";
    funding.append(a, document.createElement("br"));
  }
  if (funding && (/^[a-z0-9_]{1,40}$/i.test(coffeeHandle) || sponsorsActive)) {
    const note = document.createElement("p");
    note.textContent="Optional contributions go to Muhammad Ardhin to help maintain Pebble. Every feature stays free for everyone.";
    funding.append(note);
    if (/^[a-z0-9_]{1,40}$/i.test(coffeeHandle))
      link("Buy me a coffee · suggested US$3","https://buymeacoffee.com/"+coffeeHandle);
    if (sponsorsActive) link("Sponsor on GitHub","https://github.com/sponsors/ardhin23");
  }

  // Basic opt-in. No third-party request, even for a consent ping, before acceptance.
  const box = document.getElementById("analytics-choice");
  if (!box || !/^G-[A-Z0-9]{6,15}$/.test(measurementId) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === "1" || location.search) return;
  const key="pebble-public-stats";
  function remember(value) {pref=value;try {sessionStorage.setItem(key,value)} catch {}}
  let pref;
  try {pref=sessionStorage.getItem(key)} catch {}
  function button(label,fn) {
    const b=document.createElement("button");
    b.type="button"; b.textContent=label; b.onclick=fn; box.append(b);
  }
  function render(value,focus=false) {
    box.hidden=false;
    box.replaceChildren();
    const p=document.createElement("p");
    p.textContent=value==="yes" ? "Optional Google Analytics is enabled for these guides in this tab." :
      value==="no" ? "Optional analytics is off." :
      "Adults can allow Google Analytics on the guides in this tab. Google uses cookies and receives visit and device information. The communication board stays untracked. You can change this choice here at any time.";
    const privacy=document.createElement("a");
    privacy.href="/handbook.html#privacy";
    privacy.textContent="How analytics works";
    p.append(" ",privacy);
    box.append(p);
    if(value==="yes") button("Turn off analytics",()=>{
      window["ga-disable-"+measurementId]=true;
      remember("no");
      try {for(const item of document.cookie.split(";")) {
        const name=item.trim().split("=")[0];
        if(/^_pebble_ga(?:_|$)/.test(name)) for(const path of routes)
          document.cookie=name+"=; Max-Age=0; Path="+path+"; Secure; SameSite=Lax";
      }} catch { /* Cookie access can be blocked independently. */ }
      location.reload();
    });
    else {
      button("Allow analytics",()=>{remember("yes");render("yes",true);start()});
      if(value!=="no") button("Decline",()=>{remember("no");render("no",true)});
    }
    if(focus) box.querySelector("button").focus();
  }
  function start() {
    const url=origin+pathname;
    window.dataLayer=[];
    function tag(){ window.dataLayer.push(arguments) }
    tag("consent","default",{analytics_storage:"granted",ad_storage:"denied",
      ad_user_data:"denied",ad_personalization:"denied"});
    tag("js",new Date());
    tag("config",measurementId,{send_page_view:false,allow_google_signals:false,
      allow_ad_personalization_signals:false,cookie_prefix:"_pebble",cookie_path:pathname,
      cookie_domain:"none",cookie_expires:0,page_location:url,page_referrer:""});
    tag("event","page_view",{page_location:url,page_referrer:"",page_title:document.title});
    const script=document.createElement("script");
    script.async=true;script.referrerPolicy="no-referrer";
    script.src="https://www.googletagmanager.com/gtag/js?id="+measurementId;
    document.head.append(script);
  }
  window.addEventListener("pageshow",e=>{
    if(!e.persisted) return;
    try { if(sessionStorage.getItem(key)!==pref) location.reload() } catch {}
  });
  render(pref);
  if(pref==="yes") start();
})();
