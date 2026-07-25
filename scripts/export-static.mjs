import { readFile, writeFile } from "node:fs/promises";

const response = await fetch("http://127.0.0.1:3000/");

if (!response.ok) {
  throw new Error(`Could not render the local site (${response.status}).`);
}

const rendered = await response.text();
const bodyStart = rendered.indexOf("<body>") + "<body>".length;
const firstRuntimeScript = rendered.indexOf("<script", bodyStart);

if (bodyStart < "<body>".length || firstRuntimeScript === -1) {
  throw new Error("Could not find the rendered page body.");
}

const body = rendered
  .slice(bodyStart, firstRuntimeScript)
  .replaceAll('src="/', 'src="public/');

const css = (await readFile(new URL("../app/globals.css", import.meta.url), "utf8"))
  .replaceAll('url("/', 'url("public/');

const document = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Matthias Chung | Mathematics at Emory University</title>
    <meta
      name="description"
      content="Matthias Chung is an Associate Professor of Mathematics at Emory University working in scientific machine learning, inverse problems, and numerical linear algebra."
    />
    <link rel="icon" href="public/favicon-tia.svg" type="image/svg+xml" />
    <style>
${css}
    </style>
  </head>
  <body>
${body}
  </body>
</html>
`;

await writeFile(new URL("../index.html", import.meta.url), document);
console.log("Created index.html from the current site.");
