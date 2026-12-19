import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./style.css";
export const metadata = {
  title: "Pebble Says | Free AAC communication board",
  alternates: { canonical: "https://pebblesays.xyz/" },
  referrer: "no-referrer",
  openGraph: {title: "Pebble Says", description: "Your message. Your way. Free AAC in English and Bahasa Indonesia.",url:"https://pebblesays.xyz/",type:"website"},
  description: "Point, show or speak a message.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head><script src="/canonical.js" defer></script></head>
      <body>
        <noscript>
          <a href="/basic.html">Basic board · Papan dasar</a>
        </noscript>
        {children}
      </body>
    </html>
  );
}
