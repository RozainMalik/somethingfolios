import { useEffect, useRef, useState } from "react";
import { FiX, FiArrowUp } from "react-icons/fi";
import { LuBot } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import { answer, suggestions, warmBot } from "../bot";
import { ground } from "../ground";
import { profile } from "../data";
import cringe from "../assets/stickers/anya-cringe.webp";

const hello = {
  from: "bot",
  text: `Hi! Want some tea? ;). Ask about research, papers, projects, skills or how to get in touch.`,
  chips: suggestions,
};

/** Floating "Ask about Rozain" chat. Rule-based (src/bot.js): no API, no key. */
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([hello]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const list = useRef();
  const input = useRef();

  // Other parts of the page can open the bot with: window.dispatchEvent(new Event("open-bot"))
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-bot", show);
    return () => window.removeEventListener("open-bot", show);
  }, []);

  // Opening the chat starts loading the meaning-search model in the background.
  useEffect(() => {
    if (open) {
      input.current?.focus();
      warmBot();
    }
  }, [open]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const ask = async (q) => {
    const question = q.trim();
    if (!question || typing) return;
    setMsgs((m) => [...m, { from: "me", text: question }]);
    setText("");
    setTyping(true);
    // A short minimum pause so replies don't appear instantly; feels less mechanical.
    const [reply] = await Promise.all([answer(question), new Promise((r) => setTimeout(r, 650))]);
    setTyping(false);
    setMsgs((m) => [...m, { from: "bot", ...reply }]);
  };

  return (
    <>
      <button
        className={`botfab ${open ? "is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="bot-panel"
        aria-label={open ? "Close chat" : `Ask a question about ${profile.first}`}
      >
        {open ? <FiX /> : <LuBot />}
        <span>{open ? "Close" : "Ask"}</span>
      </button>

      {open && (
        <section
          id="bot-panel"
          className="bot"
          role="dialog"
          aria-label={`Chat about ${profile.first}`}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <header className="bot__head">
            <div>
              <p className="bot__title"><LuBot aria-hidden="true" /> Ask about {profile.first}</p>
              {/* <p className="bot__sub">Answers come from this page only</p> */}
            </div>
            <button className="bot__x" onClick={() => setOpen(false)} aria-label="Close chat"><FiX /></button>
          </header>

          <div className="bot__list" ref={list} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`msg msg--${m.from}`}>
                {m.sticker === "cringe" && (
                  <span className="msg__sticker">
                    <img className="sticker" src={cringe} alt="" aria-hidden="true" width={240} height={257} draggable="false" />
                  </span>
                )}
                <p>{m.text}</p>
                {(m.links || m.go) && (
                  <div className="msg__acts">
                    {m.links?.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.gh && <FaGithub />} {l.label} ↗
                      </a>
                    ))}
                    {m.go && (
                      <button onClick={() => { ground(m.go.target); if (window.innerWidth < 640) setOpen(false); }}>
                        {m.go.label} →
                      </button>
                    )}
                  </div>
                )}
                {m.chips && i === msgs.length - 1 && (
                  <div className="msg__chips">
                    {m.chips.map((c) => <button key={c} onClick={() => ask(c)}>{c}</button>)}
                  </div>
                )}
              </div>
            ))}
            {typing && <div className="msg msg--bot msg--typing" aria-label="typing"><i /><i /><i /></div>}
          </div>

          <form className="bot__form" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask a question…"
              aria-label="Your question"
              autoComplete="off"
            />
            <button type="submit" disabled={!text.trim() || typing} aria-label="Send"><FiArrowUp /></button>
          </form>
        </section>
      )}
    </>
  );
}
