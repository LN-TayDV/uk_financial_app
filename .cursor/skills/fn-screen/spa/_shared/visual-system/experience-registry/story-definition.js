/**
 * Story Definition — Main Story + L1–L4 mapping helpers
 */
(function (global) {
  "use strict";

  function fromVisualStory(id, vs) {
    if (!vs) return null;
    return {
      screen: id,
      mainStory: vs.message,
      signal: vs.signal,
      why: vs.why,
      explore: vs.explore,
      levels: {
        L1: vs.message,
        L2: vs.why,
        L3: "Thông tin hỗ trợ · tham khảo (progressive)",
        L4: vs.explore,
        Audit: "Theo dõi nguồn · không phê duyệt",
      },
    };
  }

  function validate(story) {
    var issues = [];
    if (!story || !story.mainStory || story.mainStory.length < 12) issues.push("mainStory");
    if (!story.levels || !story.levels.L1 || !story.levels.L2 || !story.levels.L4) issues.push("levels");
    if (story.mainStory && story.mainStory.split("·").length > 3) issues.push("multi-story");
    return { ok: issues.length === 0, issues: issues };
  }

  global.StoryDefinition = { fromVisualStory: fromVisualStory, validate: validate };
})(typeof window !== "undefined" ? window : globalThis);
