import { useRef, useState } from "react";
import { Check, Copy, Mail, Snowflake, X, Share2, Heart } from "lucide-react";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import { Village } from "./Village";
import "./christmas.css";

const messages = {
  en: {
    intro: "A little Christmas wish for you",
    open: "Open your card",
    share: "Share this card",
    copy: "Copy link",
    copied: "Link copied",
    snow: "Falling snow",
    close: "Close",
    title: "Dear friend,",
    wish: "May you find a little Christmas magic in the ordinary things. A familiar voice on the phone, a warm drink in your hands, a reason to laugh until your cheeks hurt.",
    end: "Wherever you are tonight, I hope you feel loved.",
  },
  vi: {
    intro: "Một lời chúc Giáng sinh dành cho bạn",
    open: "Mở thiệp",
    share: "Chia sẻ thiệp",
    copy: "Sao chép liên kết",
    copied: "Đã sao chép",
    snow: "Tuyết rơi",
    close: "Đóng",
    title: "Gửi bạn,",
    wish: "Chúc bạn tìm thấy chút phép màu Giáng sinh trong những điều bình dị. Một giọng nói thân quen qua điện thoại, một tách trà nóng trong tay, một câu chuyện khiến bạn cười đến mỏi cả má.",
    end: "Dù đêm nay bạn ở đâu, mong bạn luôn cảm thấy mình được yêu thương.",
  },
};
const flakes = Array.from({ length: 94 }, (_, i) => (
  <i
    key={i}
    style={{
      left: ((i * 61) % 97) + "%",
      top: ((i * 47) % 101) + "%",
      width: 2 + (i % 4),
      animationDuration: 9 + (i % 12) + "s",
      animationDelay: -i * 0.83 + "s",
    }}
  />
));
export default function Christmas() {
  const [lang, setLang] = useState<"en" | "vi">("vi");
  const [snow, setSnow] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [sharing, setSharing] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const url = window.location.origin + "/christmas";
  const m = messages[lang];
  function open(share: boolean) {
    setSharing(share);
    setCopied(false);
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      link.current?.select();
    }
  }
  return (
    <main className="noel" lang={lang}>
      <Village />
      {snow && (
        <div aria-hidden="true" className="flakes">
          {flakes}
        </div>
      )}
      <header>
        <button
          onClick={() => setLang(lang === "en" ? "vi" : "en")}
          aria-label={lang === "en" ? "Tiếng Việt" : "English"}
        >
          {lang === "en" ? "VI" : "EN"}
        </button>
        <button
          aria-pressed={snow}
          aria-label={m.snow}
          title={m.snow}
          onClick={() => setSnow(!snow)}
        >
          <Snowflake />
        </button>
        <button aria-label={m.share} title={m.share} onClick={() => open(true)}>
          <Share2 />
        </button>
      </header>
      <section>
        <div className="star" aria-hidden="true">
          ✦
        </div>
        <h1 lang="en">
          <em>Merry</em>Christmas
        </h1>
        <p>{m.intro}</p>
        <button className="gift" onClick={() => open(false)}>
          <Mail />
          {m.open}
        </button>
      </section>
      <dialog
        ref={dialog}
        aria-labelledby="wish-heading"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            aria-label={m.close}
            className="dismiss"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <Heart fill="currentColor" />
          <h2 id="wish-heading">{sharing ? m.share : m.title}</h2>
          {sharing ? (
            <>
              <input
                ref={link}
                readOnly
                aria-label="URL"
                value={url}
                onFocus={(e) => e.target.select()}
              />
              <button className="gift" onClick={copy} aria-live="polite">
                {copied ? <Check /> : <Copy />}
                {copied ? m.copied : m.copy}
              </button>
            </>
          ) : (
            <>
              <p>{m.wish}</p>
              <p>{m.end}</p>
              <button className="gift" onClick={() => open(true)}>
                <Share2 />
                {m.share}
              </button>
            </>
          )}
        </article>
      </dialog>
    </main>
  );
}
