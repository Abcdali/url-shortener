import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Copy, Check, Link2, ExternalLink } from "lucide-react";



export default function UrlShortener() {
  const [input, setInput] = useState("");
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setError("");
    setLoading(true);

    const API_BASE = "https://url-shortener-production-b741.up.railway.app";
try {
  const res = await fetch(`${API_BASE}/api/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ originalUrl: input }),
  });
  if (!res.ok) throw new Error("Failed to shorten URL");
  const data = await res.json();

  setUrls([data, ...urls]);
  setInput("");
} catch (err) {
  setError("Couldn't press that link. Check the URL and try again.");
} finally {
  setLoading(false);
}
  }

  function handleCopy(url, id) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div className="min-h-screen w-full" style={{ background: "#14171C" }}>
      <div className="max-w-2xl mx-auto px-6 py-20">
        {/* Hero */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: "#C9793F" }}>
              <Link2 size={16} className="text-black" strokeWidth={2.5} />
            </div>
            <span className="text-sm tracking-widest uppercase" style={{ color: "#8A93A1", fontFamily: "monospace" }}>
              Link Press
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-semibold leading-tight mb-3"
            style={{ color: "#EDEFF2", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Compress any link
            <br />
            down to size.
          </h1>
          <p className="text-base" style={{ color: "#8A93A1" }}>
            Paste a long URL. Get back something you can actually read out loud.
          </p>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div
            className="flex items-center gap-2 p-2 rounded-xl border transition-colors"
            style={{ background: "#1E232B", borderColor: error ? "#B5533B" : "#2A3038" }}
          >
            <input
              type="url"
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://example.com/a/very/long/path?that=goes-on-forever"
              className="flex-1 bg-transparent outline-none px-3 py-2.5 text-sm"
              style={{ color: "#EDEFF2", fontFamily: "monospace" }}
            />
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium shrink-0 disabled:opacity-60"
              style={{ background: "#C9793F", color: "#14171C" }}
            >
              {loading ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="w-3.5 h-3.5 border-2 rounded-full"
                  style={{ borderColor: "#14171C", borderTopColor: "transparent" }}
                />
              ) : (
                <>
                  Press <ArrowRight size={14} />
                </>
              )}
            </motion.button>
          </div>
          {error && (
            <p className="mt-2 text-sm" style={{ color: "#D98B75" }}>
              {error}
            </p>
          )}
        </form>

        {/* Results list */}
        <div className="space-y-3 mt-10">
          <AnimatePresence initial={false}>
            {urls.map((url) => (
              <motion.div
                key={url._id}
                layout
                initial={{ opacity: 0, scale: 0.9, height: 0 }}
                animate={{ opacity: 1, scale: 1, height: "auto" }}
                exit={{ opacity: 0, scale: 0.9, height: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border p-4 overflow-hidden"
                style={{ background: "#1E232B", borderColor: "#2A3038" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs truncate mb-1" style={{ color: "#8A93A1" }}>
                      {url.originalUrl}
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#C9793F", fontFamily: "monospace" }}
                      >
                        {url.shortUrl.replace("http://", "")}
                      </span>
                      <a href={url.shortUrl} target="_blank" rel="noreferrer">
                        <ExternalLink size={12} style={{ color: "#8A93A1" }} />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs" style={{ color: "#8A93A1" }}>
                      {url.clicks} click{url.clicks !== 1 ? "s" : ""}
                    </span>
                    <button
                      onClick={() => handleCopy(url.shortUrl, url._id)}
                      className="w-7 h-7 rounded-md flex items-center justify-center transition-colors"
                      style={{ background: "#14171C" }}
                    >
                      {copiedId === url._id ? (
                        <Check size={13} style={{ color: "#6FA287" }} />
                      ) : (
                        <Copy size={13} style={{ color: "#8A93A1" }} />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {urls.length === 0 && (
            <div
              className="text-center py-14 rounded-xl border border-dashed"
              style={{ borderColor: "#2A3038" }}
            >
              <p className="text-sm" style={{ color: "#5A6270" }}>
                Nothing pressed yet. Paste a link above to start.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}