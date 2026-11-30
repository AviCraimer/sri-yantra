
// Standalone build: the page was written for Claude's artifact runtime (window.claude.use).
// Here a small stand-in keeps saved palettes in this browser's localStorage, and there is no
// platform download prompt or owner check, so downloads are ordinary browser downloads.
window.__standalone = true;
(function () {
  const KEY = "yantra-standalone-db-1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const write = (all) => {
    try { localStorage.setItem(KEY, JSON.stringify(all)); }
    catch (e) { const err = new Error("This browser's storage is full."); err.code = "quota_exceeded"; throw err; }
  };
  const listeners = {};
  const snapshot = (coll) => {
    const docs = Object.entries(read()[coll] || {}).map(([id, d]) => ({ id, exists: true, data: () => d }));
    return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false, hasPendingWrites: false }, docChanges: () => [] };
  };
  const notify = (coll) => (listeners[coll] || []).forEach(f => { try { f(snapshot(coll)); } catch (e) {} });
  const change = (coll, id, fn) => { const all = read(); all[coll] = all[coll] || {}; fn(all[coll], id); write(all); notify(coll); };
  const db = {
    collection: (coll) => ({
      onSnapshot: (f) => { (listeners[coll] = listeners[coll] || []).push(f); setTimeout(() => f(snapshot(coll)), 0); return () => { listeners[coll] = listeners[coll].filter(g => g !== f); }; },
      doc: (id) => ({
        set: async (d) => change(coll, id, (c) => { c[id] = JSON.parse(JSON.stringify(d)); }),
        update: async (d) => change(coll, id, (c) => { c[id] = { ...(c[id] || {}), ...JSON.parse(JSON.stringify(d)) }; }),
        delete: async () => change(coll, id, (c) => { delete c[id]; })
      })
    })
  };
  // another tab saving palettes updates this one too
  addEventListener("storage", (e) => { if (e.key === KEY) Object.keys(listeners).forEach(notify); });
  window.claude = { use: async (name) => (name === "db" ? db : null) };
})();
