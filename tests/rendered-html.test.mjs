import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Bee Green Organic home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="th"/i);
  assert.match(html, /Bee Green Organic \| ด้วยความรัก จากธรรมชาติ/);
  assert.match(html, /ครีมมะพร้าว/);
  assert.match(html, /ผลิตภัณฑ์เพิ่มเติมกำลังเตรียมข้อมูล/);
  assert.doesNotMatch(html, /คุณแม่|ของน้ำ|น้ำทำ Bee Green/);
  assert.match(html, /bee-green-products\.jpg/);
  assert.match(html, /og\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});
