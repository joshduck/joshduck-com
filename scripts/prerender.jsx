import { readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App, { pages } from "../src/App";

const template = await readFile("build/index.html", "utf8");
for (const path of [...Object.keys(pages), "/404.html"]) {
  const markup = renderToString(
    <StaticRouter location={path}><App /></StaticRouter>
  );
  const title = markup.match(/<title>.*?<\/title>/)[0];
  const html = template
    .replace("</head>", () => `  ${title}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup.replace(title, "")}</div>`);
  await writeFile(path === "/" ? "build/index.html" : `build${path}`, html);
}
