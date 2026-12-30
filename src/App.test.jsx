import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import projects from "./data/projects.json";

function render(path) {
  return renderToStaticMarkup(
    <StaticRouter location={path}><App /></StaticRouter>
  );
}

it("shows the home page without Twitter or blog links", () => {
  const html = render("/");
  expect(html).toContain("Brisbane");
  expect(html).toContain("linkedin.com/in/joshduck");
  expect(html).not.toMatch(/twitter|\/blog\//i);
});

it.each(["/blog/", "/blog/2017/02/01/optimising-for-iteration/"])(
  "shows the missing page for %s",
  path => expect(render(path)).toContain("<h1>404 Not Found</h1>")
);

it("links to personal projects and dates every project, newest first", () => {
  const html = render("/projects.html");
  expect(html).toContain('href="https://gamecreator.joshduck.com/"');
  expect(html).toContain('href="https://unwobble.mov/"');
  expect(html).toContain('href="https://unwobble.mov/app"');
  expect(html).toContain('href="https://unwobble.mov/app/?demo=highland"');
  expect(html).toContain('href="https://allthetags.com/"');
  const years = [...html.matchAll(/<time [^>]*>(\d{4})<\/time>/g)].map(m => Number(m[1]));
  expect(years).toEqual(projects.map(p => p.year).sort((a, b) => b - a));
});

it("covers work from Facebook through Microsoft and keeps education", () => {
  const html = render("/resume.html");
  expect(html).toMatch(/Microsoft.*Head of Engineering, Clipchamp.*Sep 2021.*Present/);
  expect(html).toMatch(/Sep 2020.*Sep 2021.*Jan 2020.*Sep 2020.*Dec 2019/);
  expect(html).toMatch(/Facebook.*UI Engineer.*May 2011.*Griffith University/);
  expect(html).not.toMatch(/Brightlabs|Various|DoubleClick Industries|Bugal/);
});
