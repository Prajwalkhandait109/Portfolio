"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "./icons";

type Status = "idle" | "copied" | "failed";

type ContactActionsProps = {
  email: string;
  /** id of the element that shows the address as selectable text. */
  addressId: string;
};

const MESSAGES: Record<Status, string> = {
  idle: "",
  copied: "Email address copied.",
  failed: "Copying didn’t work here. The address above is selected, so you can copy it yourself.",
};

/** Older browsers and non-secure origins: copy through a temporary field. */
function legacyCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

function selectContents(id: string) {
  const node = document.getElementById(id);
  const selection = window.getSelection();
  if (!node || !selection) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
}

/**
 * "Email me" always works as a plain mailto link. "Copy email" is added once
 * the script is running, reports the outcome in a live region, and falls back
 * to selecting the visible address when the clipboard is unavailable.
 */
export function ContactActions({ email, addressId }: ContactActionsProps) {
  const [canCopy, setCanCopy] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setCanCopy(true);
    return () => window.clearTimeout(timer.current);
  }, []);

  async function copy() {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) copied = legacyCopy(email);
    if (!copied) selectContents(addressId);

    setStatus(copied ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), copied ? 4000 : 12000);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${email}`} className="button button-primary">
          Email me
          <ArrowUpRight />
        </a>
        {canCopy ? (
          <button type="button" className="button" onClick={copy}>
            Copy email
            {status === "copied" ? <Check /> : <Copy />}
          </button>
        ) : null}
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-6 text-sm ${status === "failed" ? "text-ink" : "text-ink-soft"}`}
      >
        {MESSAGES[status]}
      </p>
    </div>
  );
}
