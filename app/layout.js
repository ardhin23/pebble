import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./style.css";
const url = "https://pebblesays.xyz/";
const title = "Pebble Says | Free AAC communication board";
const description = "Show or speak feelings, needs and body sensations with a free AAC board. Use picture cards, typing or drawing. No account needed. Works offline after setup.";
const image = url + "pebble-share.png";
export const metadata = {
  title, description,
  verification: { other: { "msvalidate.01": "074E616990D1A451FAF92C10DDF05237" } },
  alternates: { canonical: url },
  referrer: "no-referrer",
  icons: { icon: "/pebble.svg" },
  openGraph: {title, description, url, type:"website", siteName:"Pebble Says",
    images:[{url:image,width:1200,height:630,alt:"Pebble Says. Free AAC communication board."}]},
  twitter: {card:"summary_large_image",title,description,images:[image]},
};
const app = {
  "@context":"https://schema.org","@type":"WebApplication",name:"Pebble Says",
  url,description,image,applicationCategory:"CommunicationApplication",
  operatingSystem:"Any",isAccessibleForFree:true,softwareVersion:"6.2",
  offers:{"@type":"Offer",price:"0",priceCurrency:"USD"},
  author:{"@type":"Person",name:"Muhammad Ardhin"},
  license:"https://www.gnu.org/licenses/gpl-3.0.html",
  softwareHelp:url+"handbook",featureList:["Picture cards","Body map","Speech","Drawing","Partner mode"]
};
export default function Layout({children}) {
  return <html lang="en">
    <head><script src="/canonical.js" defer></script>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(app)}}/>
    </head>
    <body><noscript><p>Enable JavaScript to use the interactive board. <a href="/about.html">Read the AAC guide</a>.</p></noscript>
      {children}
    </body>
  </html>;
}
