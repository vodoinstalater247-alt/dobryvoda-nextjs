import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { articleForDisplay, type BlogArticle } from "./blog";
import media from "./blog-media.json";

test("archived article images resolve to local WebP files", () => {
  const paths = Object.values(media);
  assert.equal(new Set(paths).size, paths.length);
  for (const [url, local] of Object.entries(media)) {
    const row = { cover_image_url: url, content_html: '<img src="' + url + '">' } as BlogArticle;
    const article = articleForDisplay(row);
    assert.equal(article.cover_image_url, local);
    assert.equal(article.content_html, '<img src="' + local + '">');
    assert.equal(readFileSync("public" + local).toString("ascii", 8, 12), "WEBP");
  }
});

test("future photos and manually entered content stay unchanged", () => {
  const row = { cover_image_url: "/images/new.webp", content_html: "<p>Nový článok</p>" } as BlogArticle;
  assert.deepEqual(articleForDisplay(row), row);
});
