import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export {
  pageSeo,
  renderedPaths,
  publicPaths,
  siteUrl,
  siteIndexable,
} from "./seo";

export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
}
