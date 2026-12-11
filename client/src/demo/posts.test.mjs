import assert from "node:assert/strict";
import test from "node:test";
import { filterPosts, makeDraft, samplePosts } from "./posts.mjs";

test("search normalizes case and combines all words with a selected topic", () => {
  assert.deepEqual(filterPosts(samplePosts, "  SHIPPING   ", ""), []);
  assert.equal(filterPosts(samplePosts, "  SHIP   checklist ", "Development")[0].id, "release-checklist");
  assert.equal(filterPosts(samplePosts, "ship checklist", "Design").length, 0);
  assert.equal(filterPosts(samplePosts, "", "").length, samplePosts.length);
});

test("synthetic draft requires content and a known topic; text stays literal", () => {
  assert.ok(makeDraft({ title: " ", body: "text", category: "Writing" }).error);
  assert.ok(makeDraft({ title: "Demo", body: "text", category: "Other" }).error);
  const result = makeDraft({ title: " Demo ", body: " <b>literal</b>\n\nNext ", category: "Writing" });
  assert.equal(result.draft.title, "Demo");
  assert.deepEqual(result.draft.paragraphs, ["<b>literal</b>", "Next"]);
});
