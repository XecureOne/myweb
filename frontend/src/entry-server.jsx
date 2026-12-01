// Build-time renderer: `vite build --ssr src/entry-server.jsx` bundles this, and scripts/pages.mjs calls
// render(path) for every page, so each HTML file ships with its full text (for search engines and link previews).
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { onError: (err) => { throw err; } }
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}
