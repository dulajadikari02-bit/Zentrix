import { Check, Copy, X } from "lucide-react";
import { useRef, useState } from "react";
import { buyText, buyUrl, site } from "@shared/site";
import { TelegramIcon } from "@/components/brand/icons";
import { Button, ButtonLink } from "./Button";

/**
 * "Continue on Telegram": opens the support chat with the buy message already
 * typed, copies the message, and shows a pop-up with the message (in case the
 * Telegram app does not pre-fill it, the buyer can paste it).
 */
export function TelegramBuyButton({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const text = buyText();
  const handle = `@${site.brand.telegram}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function start() {
    void copy();
    window.open(buyUrl(), "_blank", "noopener,noreferrer");
    dialogRef.current?.showModal();
  }

  return (
    <>
      <Button size="lg" className={className} onClick={start} aria-haspopup="dialog">
        <TelegramIcon size={19} />
        Continue on Telegram
      </Button>

      <dialog
        ref={dialogRef}
        aria-labelledby="tg-pop-title"
        onClose={() => setCopied(false)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto w-[min(92vw,440px)] rounded-3xl border border-line-strong bg-card p-0 text-text-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-accent/15 text-accent">
                <TelegramIcon size={21} />
              </span>
              <div>
                <h2 id="tg-pop-title" className="text-[19px]">
                  Your message is ready
                </h2>
                <p className="text-[14px] text-text-3">To {handle} on Telegram</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="grid size-9 shrink-0 place-items-center rounded-full text-text-3 hover:bg-white/5 hover:text-text"
              aria-label="Close"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <blockquote className="mt-6 rounded-2xl rounded-tl-sm border border-accent/30 bg-accent/[0.08] px-4 py-3.5 text-[15px] leading-relaxed text-text">
            {text}
          </blockquote>

          <p className="mt-4 text-[14px] leading-relaxed">
            Telegram opens with this message — just tap <strong className="text-text">Send</strong>. If the message box is empty,
            paste it{copied ? " (we copied it for you)" : ""}.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <ButtonLink to={buyUrl()} external size="md" className="sm:flex-1">
              <TelegramIcon size={17} />
              Open Telegram chat
            </ButtonLink>
            <Button variant="ghost" size="md" onClick={() => void copy()}>
              {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              {copied ? "Copied" : "Copy message"}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
