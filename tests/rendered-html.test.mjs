import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the portfolio foundation", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="ru"/);
  assert.match(html, /<h1[^>]*>.*Продуктовый дизайн/s);
  assert.match(html, /Избранные работы/);
  assert.match(html, /Viled Commerce Experience/);
  assert.match(html, /mailto:alexandrkarb@gmail\.com/);
  assert.match(html, /data-morphing-wordmark/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("renders the case narrative", async () => {
  const response = await render("/work/product-attribute-management");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Commerce CMS/);
  assert.match(html, /Карта продукта/);
  assert.match(html, /Commerce Design System/);
  assert.match(html, /Следующий кейс/);
});

test("ends the narrative with an unpublished project", async () => {
  const response = await render("/work/viled-commerce-experience");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Product Vision мобильного приложения/);
  assert.match(html, /скоро/);
  assert.doesNotMatch(html, /href="\/work\/product-vision/);
});

test("renders a Russian not-found page", async () => {
  const response = await render("/work/missing");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /Страница не найдена/);
});
