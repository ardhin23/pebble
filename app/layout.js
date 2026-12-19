import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./style.css";
export const metadata = {
  title: "Pebble Says | Free AAC communication board",
  alternates: { canonical: "https://pebblesays.xyz/" },
  referrer: "no-referrer",
  openGraph: {title: "Pebble Says", description: "Your message. Your way. A free communication board for feelings and needs.",url:"https://pebblesays.xyz/",type:"website"},
  description: "Point, show or speak a message.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head><script src="/canonical.js" defer></script></head>
      <body>
        <noscript>
          <p>Enable JavaScript to use the interactive board.</p>
        </noscript>
        {children}
      </body>
    </html>
  );
}
