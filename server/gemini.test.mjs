import test from "node:test";
import assert from "node:assert/strict";
import { askGemini } from "./dist/services/geminiClient.js";
test("Gemini chat preserves context and handles unavailable replies", async t => {
  process.env.GEMINI_API_KEY = "test-only";
  const history = [{role:"user",content:"What is TruthLens?"},{role:"assistant",content:"An extension"},{role:"user",content:"What does it do?"}];
  const request = t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url.includes("test-only"), false);
    assert.equal(init.headers["x-goog-api-key"], "test-only");
    assert.deepEqual(JSON.parse(init.body).contents.map(x => x.role), ["user","model","user"]);
    return Response.json({candidates:[{finishReason:"STOP",content:{parts:[{thought:true,text:"internal"},{text:"Answer"}]}}]});
  });
  assert.equal(await askGemini("system",history),"Answer");
  request.mock.mockImplementation(async () => new Response("",{status:429}));
  await assert.rejects(askGemini("system",history),/429/);
  request.mock.mockImplementation(async () => Response.json({candidates:[]}));
  await assert.rejects(askGemini("system",history),/complete/);
});
