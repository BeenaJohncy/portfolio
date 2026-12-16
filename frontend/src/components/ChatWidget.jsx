
import { useEffect, useRef, useState } from "react";
import mascot from "../assets/mascot.webp";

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
    const [hasOpened, setHasOpened] = useState(false);

    const listRef = useRef(null);
    const inputRef = useRef(null);
    const handledId = useRef(null);

    useEffect(() => {
        listRef.current?.scrollTo({
            top: listRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages, loading]);

    useEffect(() => {
        if (open) {
            setHasOpened(true);
            inputRef.current?.focus();
        }
    }, [open]);

    useEffect(() => {
        if (question && question.id !== handledId.current) {
            handledId.current = question.id;
            send(question.text);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [question]);

    async function send(text) {
        const prompt = text.trim();
        if (!prompt || loading) return;

        const next = [...messages, { role: "user", content: prompt }];
        setMessages(next);
        setInput("");
        setError("");
        setLoading(true);
        setSlow(false);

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

            setMessages([
                ...next,
                { role: "assistant", content: data.answer },
            ]);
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
        <div className="pointer-events-none fixed bottom-1 right-3 z-50 sm:right-5">

            {/* Chat window */}
            {open && (
                <section
                    role="dialog"
                    aria-label="Chat with Bleez"
                    onKeyDown={(e) =>
                        e.key === "Escape" && setOpen(false)
                    }
                    className="
                        pointer-events-auto
                        mb-3 flex h-[28rem]
                        max-h-[calc(100dvh-7rem)]
                        [@media(max-height:480px)]:max-h-[calc(100dvh-5.5rem)]
                        w-[calc(100vw-1.5rem)] max-w-sm
                        flex-col overflow-hidden rounded-2xl
                        border border-teal-500/20
                        bg-[#101D2A]
                        shadow-[0_12px_50px_rgba(0,0,0,0.4)]
                    "
                >
                    {/* Header */}
                    <header className="
                        flex items-center justify-between
                        border-b border-teal-500/15
                        bg-[#142638] px-4 py-3
                    ">
                        <div className="flex items-center gap-2">
                            <div className="
                                flex h-9 w-9 items-center justify-center
                                rounded-full bg-teal-400/10
                                text-teal-300
                            ">
                                ✦
                            </div>
                            <div>
                                <h2 className="text-sm font-semibold text-white">
                                    Bleez
                                </h2>
                                <p className="text-xs text-teal-200/60">
                                    Beena's Portfolio Assistant
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Close chat"
                            className="
                                -my-1 grid h-9 w-9 place-items-center rounded-lg
                                text-slate-400 transition
                                hover:bg-white/5 hover:text-white
                            "
                        >
                            ✕
                        </button>
                    </header>

                    {/* Messages */}
                    <div
                        ref={listRef}
                        aria-live="polite"
                        className="
                            flex-1 space-y-3 overflow-y-auto
                            bg-[#101D2A] px-4 py-4 text-sm
                        "
                    >
                        {messages.length === 0 && (
                            <div className="space-y-3">
                                <div className="
                                    rounded-xl border border-teal-400/10
                                    bg-[#172A3A] p-3
                                ">
                                    <p className="text-sm text-slate-200">
                                        Hey! I'm Bleez 👋
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                        Ask me about Beena's experience,
                                        projects or technical skills.
                                    </p>
                                </div>

                                <p className="text-xs font-medium text-teal-200/60">
                                    TRY ASKING
                                </p>

                                {SUGGESTIONS.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => send(s)}
                                        className="
                                            block w-full rounded-xl
                                            border border-teal-500/15
                                            bg-[#172A3A] px-3 py-2.5
                                            text-left text-xs text-slate-200
                                            transition hover:border-teal-400/50
                                            hover:bg-teal-400/5
                                            focus-visible:ring-2
                                            focus-visible:ring-teal-400
                                        "
                                    >
                                        {s} →
                                    </button>
                                ))}
                            </div>
                        )}

                        {messages.map((m, i) => (
                            <p
                                key={i}
                                className={
                                    m.role === "user"
                                        ? "ml-8 break-words rounded-2xl rounded-br-sm bg-teal-400 px-3 py-2.5 text-slate-950"
                                        : "mr-8 whitespace-pre-wrap break-words rounded-2xl rounded-bl-sm border border-teal-500/10 bg-[#1A3042] px-3 py-2.5 text-slate-200"
                                }
                            >
                                {m.content}
                            </p>
                        ))}

                        {loading && (
                            <p className="
                                mr-8 rounded-xl bg-[#1A3042]
                                px-3 py-2.5 text-xs text-teal-200/70
                            ">
                                {slow
                                    ? "Bleez is waking up, one moment…"
                                    : "Thinking…"}
                            </p>
                        )}

                        {error && (
                            <p className="rounded-lg bg-red-400/10 px-3 py-2 text-xs text-red-300">
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            send(input);
                        }}
                        className="
                            flex gap-2 border-t border-teal-500/15
                            bg-[#142638] p-3
                        "
                    >
                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            maxLength={500}
                            placeholder="Ask Bleez anything..."
                            aria-label="Your question"
                            className="
                                min-w-0 flex-1 rounded-xl
                                border border-teal-500/15
                                bg-[#101D2A] px-3 py-2
                                text-base text-white sm:text-sm
                                placeholder:text-slate-500
                                focus:border-teal-400/50
                                focus:outline-none
                            "
                        />

                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="
                                rounded-xl bg-teal-400 px-4 py-2
                                text-sm font-semibold text-slate-950
                                transition hover:bg-teal-300
                                disabled:opacity-40
                            "
                        >
                            Send
                        </button>
                    </form>
                </section>
            )}

            {/* Mascot and speech bubble */}
            <div className="flex items-center justify-end gap-1 motion-safe:animate-float">

                {!open && !hasOpened && (
                    <div className="
                        relative hidden max-w-[10rem] sm:block
                        rounded-xl border border-teal-400/20
                        bg-[#172A3A] px-3 py-2
                        text-xs leading-relaxed text-slate-200
                        shadow-lg sm:max-w-none sm:text-sm
                    ">
                        Didn't find something? Ask me.

                        {/* Bubble pointer */}
                        <span
                            aria-hidden="true"
                            className="
                                absolute -right-1.5 top-1/2
                                h-3 w-3 -translate-y-1/2
                                rotate-45 border-r border-t
                                border-teal-400/20 bg-[#172A3A]
                            "
                        />
                    </div>
                )}

                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-label={
                        open ? "Close chat with Bleez" : "Chat with Bleez"
                    }
                    className="
                        pointer-events-auto relative z-10 shrink-0 cursor-pointer
                        rounded-full focus:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-teal-400
                    "
                >
                    <img
                        src={mascot}
                        alt=""
                        className="
                            h-16 w-16 object-contain
                            drop-shadow-lg transition-transform
                            hover:scale-105 sm:h-24 sm:w-24
                            [@media(max-height:480px)]:h-14
                            [@media(max-height:480px)]:w-14
                        "
                    />
                </button>
            </div>
        </div>
    );
}
