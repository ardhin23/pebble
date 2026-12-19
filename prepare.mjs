import fs from "node:fs";
fs.mkdirSync("public", { recursive: true });
for (const ext of ["js", "wasm"])
  fs.copyFileSync(
    "node_modules/sql.js/dist/sql-wasm-browser." + ext,
    "public/sql-wasm-browser." + ext,
  );
