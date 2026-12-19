import { useRef, useState, useEffect } from "react";
import {
  Pencil,
  Circle,
  Square,
  PaintBucket,
  Undo2,
  Trash2,
  Check,
} from "lucide-react";
import { flood } from "./fill.mjs";
const colours = {
  Ink: "#20253e",
  Red: "#e0354c",
  Orange: "#f97d24",
  Yellow: "#ffcf25",
  Green: "#159558",
  Teal: "#00b7bd",
  Blue: "#2563eb",
  Purple: "#8349df",
  Pink: "#ed4fa2",
  Brown: "#894627",
  White: "#ffffff",
};
const W = 960,
  H = 600;
export default function Draw({ t }) {
  const canvas = useRef(),
    gesture = useRef(null),
    history = useRef([]);
  const [coords, put] = useState([50, 50, 25]);
  const [tool, T] = useState("Pen"),
    [line, L] = useState(colours.Ink),
    [fill, F] = useState(colours.Blue),
    [count, C] = useState(0),
    [target, U] = useState(0);
  const ctx = () =>
    canvas.current.getContext("2d", { willReadFrequently: true });
  function white() {
    let c = ctx();
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, W, H);
  }
  useEffect(() => {
    white();
  }, []);
  function snapshot() {
    return ctx().getImageData(0, 0, W, H);
  }
  function remember(img) {
    let h = history.current;
    h.push(img);
    if (h.length > 12) h.shift();
    C(h.length);
  }
  function point(e) {
    let r = canvas.current.getBoundingClientRect();
    return [
      Math.max(
        0,
        Math.min(W - 1, Math.floor(((e.clientX - r.left) * W) / r.width)),
      ),
      Math.max(
        0,
        Math.min(H - 1, Math.floor(((e.clientY - r.top) * H) / r.height)),
      ),
    ];
  }
  function down(e) {
    if (gesture.current || e.button !== 0) return;
    const [x, y] = point(e),
      c = ctx(),
      before = snapshot();
    canvas.current.setPointerCapture(e.pointerId);
    gesture.current = { id: e.pointerId, x, y, before, tool, line, fill };
    if (tool === "Pen") {
      c.fillStyle = line;
      c.beginPath();
      c.arc(x, y, 4, 0, 2 * Math.PI);
      c.fill();
    }
  }
  function move(e) {
    let g = gesture.current;
    if (!g || g.id !== e.pointerId || g.tool === "Bucket") return;
    let [x, y] = point(e),
      c = ctx();
    if (g.tool !== "Pen") c.putImageData(g.before, 0, 0);
    c.strokeStyle = g.line;
    c.lineWidth = 8;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.beginPath();
    if (g.tool === "Pen") {
      c.moveTo(g.x, g.y);
      c.lineTo(x, y);
      g.x = x;
      g.y = y;
    }
    if (g.tool === "Rectangle") c.rect(g.x, g.y, x - g.x, y - g.y);
    if (g.tool === "Circle")
      c.arc(
        (x + g.x) / 2,
        (y + g.y) / 2,
        Math.min(
          Math.max(Math.abs(x - g.x), Math.abs(y - g.y)) / 2,
          (x + g.x) / 2,
          W - (x + g.x) / 2,
          (y + g.y) / 2,
          H - (y + g.y) / 2,
        ),
        0,
        Math.PI * 2,
      );
    c.stroke();
  }
  function end(e, cancel = false) {
    let g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (cancel) ctx().putImageData(g.before, 0, 0);
    else if (g.tool === "Bucket") {
      let img = snapshot();
      if (flood(img.data, W, H, ...point(e), g.fill)) {
        remember(g.before);
        ctx().putImageData(img, 0, 0);
      }
    } else {
      move(e);
      remember(g.before);
    }
    gesture.current = null;
  }
  return (
    <section className="studio">
      <div className="tools">
        {Object.entries({
          Pen: Pencil,
          Circle,
          Rectangle: Square,
          Bucket: PaintBucket,
        }).map(([name, Icon]) => (
          <button
            key={t(name)}
            aria-pressed={tool === name}
            onClick={() => {
              T(name);
              U(name === "Bucket" ? 1 : 0);
            }}
          >
            <Icon />
            {t(name)}
          </button>
        ))}
        <button
          disabled={!count}
          onClick={() => {
            if (!gesture.current) {
              ctx().putImageData(history.current.pop(), 0, 0);
              C(history.current.length);
            }
          }}
        >
          <Undo2 />
          {t("Undo")}
        </button>
        <button
          onClick={() => {
            if (!gesture.current) {
              remember(snapshot());
              white();
            }
          }}
        >
          <Trash2 />
          {t("Clear")}
        </button>
      </div>
      <div className="paints">
        {[line, fill].map((c, i) => (
          <button key={i} aria-pressed={target === i} onClick={() => U(i)}>
            <b style={{ background: c }} />
            {t(i ? "Fill" : "Line")}
          </button>
        ))}
        <div className="swatches">
          {Object.entries(colours).map(([name, c]) => (
            <button
              key={c}
              aria-label={t(target ? "Fill" : "Line") + " " + t(name)}
              title={t(name)}
              aria-pressed={c === (target ? fill : line)}
              onClick={() => (target ? F(c) : L(c))}
            >
              <b
                style={{
                  background: c,
                  color: ["Yellow", "White", "Teal", "Orange"].includes(name)
                    ? "#15162c"
                    : "white",
                }}
              >
                {c === (target ? fill : line) && <Check />}
              </b>
            </button>
          ))}
          <label title={t("Custom colour")}>
            <input
              type="color"
              aria-label={t(target ? "Custom fill" : "Custom line")}
              value={target ? fill : line}
              onChange={(e) => (target ? F(e.target.value) : L(e.target.value))}
            />
          </label>
        </div>
      </div>
      {tool !== "Pen" && (
        <details className="position">
          <summary>
            {t("Place without dragging", "Letakkan tanpa menyeret")}
          </summary>
          <div className="places">
            {coords.map((v, i) =>
              i === 2 && tool === "Bucket" ? null : (
                <label key={i}>
                  {
                    [
                      t("Across", "Mendatar"),
                      t("Down", "Menurun"),
                      t("Size", "Ukuran"),
                    ][i]
                  }{" "}
                  {v}%
                  <input
                    type="range"
                    min={i === 2 ? 2 : 0}
                    max="100"
                    value={v}
                    onChange={(e) =>
                      put(coords.map((c, j) => (j === i ? +e.target.value : c)))
                    }
                  />
                </label>
              ),
            )}
            <button
              className="primary"
              onClick={() => {
                const [a, b, d] = coords,
                  x = Math.min(W - 1, Math.round((W * a) / 100)),
                  y = Math.min(H - 1, Math.round((H * b) / 100)),
                  r = (H * d) / 200,
                  c = ctx(),
                  before = snapshot();
                if (tool === "Bucket") {
                  let img = snapshot();
                  if (!flood(img.data, W, H, x, y, fill)) return;
                  c.putImageData(img, 0, 0);
                } else {
                  c.strokeStyle = line;
                  c.lineWidth = 8;
                  c.beginPath();
                  if (tool === "Circle") c.arc(x, y, r, 0, 2 * Math.PI);
                  else c.rect(x - r, y - r, r * 2, r * 2);
                  c.stroke();
                }
                remember(before);
              }}
            >
              {t("Place", "Letakkan")}
            </button>
          </div>
        </details>
      )}
      <canvas
        ref={canvas}
        width={W}
        height={H}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={(e) => end(e)}
        onPointerCancel={(e) => end(e, true)}
        onLostPointerCapture={(e) => end(e, true)}
        aria-label={t("Drawing paper")}
        aria-describedby="hint"
      />
      <small id="hint">
        {tool === "Bucket"
          ? t(
              "Tap inside a closed shape to fill it.",
              "Ketuk bagian dalam bentuk tertutup untuk mewarnai.",
            )
          : tool === "Pen"
            ? t(
                "Draw with your finger, stylus or mouse.",
                "Gambar dengan jari, stilus atau tetikus.",
              )
            : t("Drag to draw a ", "Geser untuk menggambar ") +
              t(tool).toLowerCase() +
              "."}{" "}
        {t(
          "Your drawing stays until you clear it or reload.",
          "Gambar tetap ada sampai dihapus atau halaman dimuat ulang.",
        )}
      </small>
    </section>
  );
}
