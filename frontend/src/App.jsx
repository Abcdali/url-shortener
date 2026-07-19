import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Copy, Check, Link2, ExternalLink, AlertCircle } from "lucide-react";

const API_BASE = "https://url-shortener-production-b741.up.railway.app";

export default function UrlShortener() {
  const [input, setInput] = useState("");
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState("");
  const [inputFocused, setInputFocused] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setError("");
    setLoading(true);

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
        {/* Hero - staggered entrance */}
        <motion.div
          className="mb-12"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          <motion.div
            className="flex items-center gap-2 mb-4"
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <motion.div
              className="w-8 h-8 rounded-md flex items-center justify-center"
              style={{ background: "#C9793F" }}
              animate={{ x: [0, 6, 0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeIn" }}
              whileHover={{ scale: 1.1 }}
            >
              <Link2 size={16} className="text-black" strokeWidth={2.5} />
            </motion.div>
            <span className="text-sm tracking-widest uppercase" style={{ color: "#8A93A1", fontFamily: "monospace" }}>
              Link Press
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl font-semibold leading-tight mb-3"
            style={{ color: "#EDEFF2", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Compress any link
            <br />
            down to size.
          </motion.h1>

          <motion.p
            className="text-base"
            style={{ color: "#8A93A1" }}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Paste a long URL. Get back something you can actually read out loud.
          </motion.p>
        </motion.div>

        {/* Input form */}
        <motion.form
          onSubmit={handleSubmit}
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <motion.div
            className="flex items-center gap-2 p-2 rounded-xl border"
            animate={{
              borderColor: error ? "#B5533B" : inputFocused ? "#C9793F" : "#2A3038",
              boxShadow: inputFocused ? "0 0 0 3px rgba(201,121,63,0.15)" : "0 0 0 0px rgba(0,0,0,0)",
            }}
            transition={{ duration: 0.2 }}
            style={{ background: "#1E232B" }}
          >
            <input
              type="url"
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              placeholder="https://example.com/a/very/long/path?that=goes-on-forever"
              className="flex-1 bg-transparent outline-none px-3 py-2.5 text-sm"
              style={{ color: "#EDEFF2", fontFamily: "monospace" }}
            />
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium shrink-0 disabled:opacity-60"
              style={{ background: "#C9793F", color: "#14171C" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {loading ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center"
                  >
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                      className="w-3.5 h-3.5 border-2 rounded-full"
                      style={{ borderColor: "#14171C", borderTopColor: "transparent" }}
                    />
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    Press <ArrowRight size={14} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                className="flex items-center gap-1.5 mt-2 text-sm overflow-hidden"
                style={{ color: "#D98B75" }}
              >
                <AlertCircle size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Results list */}
        <div className="space-y-3 mt-10">
          <AnimatePresence initial={false}>
            {urls.map((url, i) => (
              <motion.div
                key={url._id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ borderColor: "#3A414C" }}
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
                        {url.shortUrl.replace("https://", "").replace("http://", "")}
                      </span>
                      <a href={url.shortUrl} target="_blank" rel="noreferrer">
                        <motion.span whileHover={{ scale: 1.15 }} className="inline-flex">
                          <ExternalLink size={12} style={{ color: "#8A93A1" }} />
                        </motion.span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs" style={{ color: "#8A93A1" }}>
                      {url.clicks} click{url.clicks !== 1 ? "s" : ""}
                    </span>
                    <motion.button
                      onClick={() => handleCopy(url.shortUrl, url._id)}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      className="w-7 h-7 rounded-md flex items-center justify-center"
                      style={{ background: "#14171C" }}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedId === url._id ? (
                          <motion.span
                            key="check"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Check size={13} style={{ color: "#6FA287" }} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Copy size={13} style={{ color: "#8A93A1" }} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {urls.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center py-14 rounded-xl border border-dashed"
              style={{ borderColor: "#2A3038" }}
            >
              <p className="text-sm" style={{ color: "#5A6270" }}>
                Nothing pressed yet. Paste a link above to start.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}