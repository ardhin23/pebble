import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./style.css";
export const metadata = {
  title: "Pebble | Communication board",
  description: "Point, show or speak a message.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
