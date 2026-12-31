// The same pure function runs in Node and the integrated Bloom dashboard.
(function () {
  "use strict";
  const metadata = {
    id: "18",
    name: "News Analytics",
    title: "News analytics",
    repository: "bloom-news-analytics",
    dependencies: ["02"],
    inputs: ["news", "country"],
    description:
      "Group articles by topic and count sources and distinct stories. Tone counts use a small English word list and do not resolve context, irony or negation.",
  };
  function requireValue(ok, message) {
    if (!ok) throw new TypeError(message);
  }
  function rows(value, label) {
    requireValue(
      Array.isArray(value) &&
        value.every((x) => x && typeof x === "object" && !Array.isArray(x)),
      label + " must be an array of records",
    );
    return value;
  }

  function run(data) {
    requireValue(
      data && typeof data === "object" && !Array.isArray(data),
      "Expected an input object",
    );
    const groups = new Map(),
      ids = new Set(),
      sources = new Set();
    const up = new Set([
      "opens",
      "growth",
      "improves",
      "improved",
      "higher",
      "gain",
      "gains",
      "expansion",
      "increase",
      "increased",
    ]);
    const down = new Set([
      "loss",
      "lower",
      "decline",
      "declines",
      "delay",
      "delays",
      "drops",
      "fell",
      "cut",
      "disruption",
    ]);
    for (const item of rows(data.news, "news")) {
      if (data.country && data.country !== item.country) continue;
      requireValue(
        item.uid && item.source && typeof item.title === "string",
        "Article needs ID, source and title",
      );
      if (ids.has(item.uid)) continue;
      ids.add(item.uid);
      sources.add(item.source);
      const topic = item.category || "Other",
        g = groups.get(topic) || {
          topic,
          stories: 0,
          positive: 0,
          neutral: 0,
          negative: 0,
        };
      const words =
        (item.title + " " + (item.body || "")).toLowerCase().match(/[a-z]+/g) ||
        [];
      const score = words.reduce(
        (n, w) => n + Number(up.has(w)) - Number(down.has(w)),
        0,
      );
      g.stories++;
      g[score > 0 ? "positive" : score < 0 ? "negative" : "neutral"]++;
      groups.set(topic, g);
    }
    return {
      summary: {
        articles: ids.size,
        topics: groups.size,
        sources: sources.size,
      },
      records: [...groups.values()].sort(
        (a, b) => b.stories - a.stories || a.topic.localeCompare(b.topic),
      ),
    };
  }

  const api = Object.freeze({ ...metadata, run });
  if (typeof module === "object" && module.exports) module.exports = api;
  else (globalThis.BloomModules ??= {})[metadata.id] = api;
})();
