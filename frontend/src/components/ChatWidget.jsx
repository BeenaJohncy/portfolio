import { useEffect, useRef, useState } from "react";
import mascot from "../assets/mascot.png";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SUGGESTIONS = [
    "What does Beena build?",
    "Tell me about the LMS backend",
    "What is her backend stack?",
];

export default function ChatWidget({ open, setOpen, question }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [slow, setSlow] = useState(false);
    const [error, setError] = useState("");
    const listRef = useRef(null);
    const inputRef = useRef(null);
    const handledId = useRef(null);
    const [hasOpened, setHasOpened] = useState(false);
    if (open && !hasOpened) setHasOpened(true); // hide the tag once chat has been opened

    useEffect(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    }, [messages, loading]);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    // When a page button asks Bleez a question, send it once.
    useEffect(() => {
        if (question && question.id !== handledId.current) {
            handledId.current = question.id;
            send(question.text);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [question]);

    async function send(text) {
        const question = text.trim();
        if (!question || loading) return;
        const next = [...messages, { role: "user", content: question }];
        setMessages(next);
        setInput("");
        setError("");
        setLoading(true);
        setSlow(false);
        // A sleeping free-tier server can take a while to answer the first request.
        const slowTimer = setTimeout(() => setSlow(true), 6000);
        try {
            const res = await fetch(`${API_URL}/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: next }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(
                    res.status === 429
                        ? "You're sending messages quickly. Please wait a minute."
                        : data.error || "Something went wrong."
                );
            }
            setMessages([...next, { role: "assistant", content: data.answer }]);
        } catch (e) {
            setError(
                e instanceof TypeError
                    ? "Can't reach Bleez right now. Please try again."
                    : e.message
            );
        } finally {
            clearTimeout(slowTimer);
            setLoading(false);
            setSlow(false);
        }
    }

    return (
        <div className="fixed bottom-0 right-2 z-50 sm:right-4">
            {open && (
                <section
                    role="dialog"
                    aria-label="Chat with Bleez"
                    onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                    className="mb-3 flex h-[28rem] max-h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-white/10 bg-neutral-950 shadow-xl"
                >
                    <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                        <div>
                            <h2 className="text-sm font-semibold text-white">Bleez</h2>
                            <p className="text-xs text-neutral-400">
                                Answers questions about Beena's work
                            </p>
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Close chat"
                            className="rounded p-1 text-neutral-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                        >
                            ✕
                        </button>
                    </header>

                    <div
                        ref={listRef}
                        aria-live="polite"
                        className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm"
                    >
                        {messages.length === 0 && (
                            <div className="space-y-2">
                                <p className="text-neutral-300">
                                    Ask about Beena's experience, projects or stack.
                                </p>
                                {SUGGESTIONS.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => send(s)}
                                        className="block w-full rounded border border-white/10 px-3 py-2 text-left text-neutral-200 hover:border-teal-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        )}
                        {messages.map((m, i) => (
                            <p
                                key={i}
                                className={
                                    m.role === "user"
                                        ? "ml-8 rounded bg-teal-400 px-3 py-2 text-neutral-950"
                                        : "mr-8 whitespace-pre-wrap rounded bg-white/5 px-3 py-2 text-neutral-100"
                                }
                            >
                                {m.content}
                            </p>
                        ))}
                        {loading && (
                            <p className="mr-8 rounded bg-white/5 px-3 py-2 text-neutral-400">
                                {slow ? "Bleez is waking up, one moment…" : "Thinking…"}
                            </p>
                        )}
                        {error && <p className="text-red-400">{error}</p>}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            send(input);
                        }}
                        className="flex gap-2 border-t border-white/10 p-3"
                    >
                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            maxLength={500}
                            placeholder="Ask a question"
                            aria-label="Your question"
                            className="min-w-0 flex-1 rounded border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                        />
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="rounded bg-teal-400 px-4 py-2 text-sm font-medium text-neutral-950 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            Send
                        </button>
                    </form>
                </section>
            )}

            <div className="flex items-start justify-end motion-safe:animate-float">
                {!open && !hasOpened && (
                    <div className="relative mt-5 max-w-[9.5rem] sm:mt-7 rounded-lg border border-teal-900/60 bg-[#0B1220] px-3 py-2 text-xs text-gray-300 shadow-lg sm:max-w-none sm:text-sm">
                        Didn&apos;t find something? Ask me.
                        <span
                            aria-hidden="true"
                            className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-teal-900/60 bg-[#0B1220]"
                        />
                    </div>
                )}

                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-label={open ? "Close chat with Bleez" : "Chat with Bleez"}
                    className="relative z-10 mt-3 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                    <img
                        src={mascot}
                        alt=""
                        className="h-20 w-20 object-contain drop-shadow-lg transition-transform hover:scale-105 sm:h-24 sm:w-24"
                    />
                </button>
            </div>
        </div>
    );
}