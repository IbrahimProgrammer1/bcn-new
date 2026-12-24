import fs from "fs";
import path from "path";

export type StitchPage = {
  body: string;
  scripts: string;
};

export function loadStitchPage(folder: string): StitchPage {
  const filePath = path.join(process.cwd(), "public", "stitch", folder, "code.html");
  return processFile(filePath, folder);
}

export type SplitStitchPage = {
  before: string;
  after: string;
  scripts: string;
};

export function loadStitchPageSplit(folder: string): SplitStitchPage {
  const filePath = path.join(process.cwd(), "public", "stitch", folder, "code.html");
  let html = fs.readFileSync(filePath, "utf8");
  html = transform(html, folder);

  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : html;

  const scripts: string[] = [];
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = scriptRegex.exec(body)) !== null) {
    const attrs = m[0].match(/<script\b[^>]*>/i)?.[0] || "";
    if (attrs.includes("src=")) continue;
    scripts.push(m[1]);
  }
  const bodyNoScripts = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

  const aboutRegex = /<section id="about"[\s\S]*?<\/section>/i;
  const parts = bodyNoScripts.split(aboutRegex);
  const before = parts[0] || "";
  const after = parts[1] || "";

  return { before, after, scripts: scripts.join("\n") };
}

function transform(html: string, folder: string): string {
  html = html.replace(/images\/image_(\d+)\.(png|jpg|jpeg|webp|svg)/g, `/stitch/${folder}/images/image_$1.$2`);
  html = html.replace(/\.\.\/aurelia-nursing-home\/AureliaNursingHome\.html/g, "/");
  html = html.replace(/\.\.\/bcn-event-detail\/BritishCollegeEventDetail\.html/g, "/events/1");
  html = html.replace(/\.\.\/bcn-news\/BritishCollegeNews\.html/g, "/news");
  html = html.replace(/\.\.\/bcn-news-detail\/BritishCollegeNewsDetail\.html/g, "/news/1");
  html = html.replace(/BritishCollegeEvents\.html/g, "/events");
  html = html.replace(/BritishCollegeNews\.html/g, "/news");
  return html;
}

function processFile(filePath: string, folder: string): StitchPage {
  let html = fs.readFileSync(filePath, "utf8");
  html = transform(html, folder);

  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : html;

  const scripts: string[] = [];
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = scriptRegex.exec(body)) !== null) {
    const attrs = m[0].match(/<script\b[^>]*>/i)?.[0] || "";
    if (attrs.includes("src=")) continue;
    scripts.push(m[1]);
  }
  const bodyNoScripts = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

  return { body: bodyNoScripts, scripts: scripts.join("\n") };
}
