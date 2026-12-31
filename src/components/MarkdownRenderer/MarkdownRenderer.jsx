import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "../../utils/clipboard";

/**
 * Reusable Copy-to-Clipboard Code Block Component
 */
function CodeBlock({ language, codeString }) {
  const [copyState, setCopyState] = useState("idle");
  const resetTimerRef = useRef(null);

  const handleCopy = async () => {
    const copied = await copyToClipboard(codeString);
    setCopyState(copied ? "copied" : "failed");

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <div className="my-4 w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080b12] text-slate-200 shadow-md">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0d121d] px-4 py-2 text-xs font-mono">
        <span className="font-semibold text-amber-400">
          {language ? language.toLowerCase() : "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/60 bg-slate-800/60 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
        >
          {copyState === "copied" ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : copyState === "failed" ? (
            <span className="font-semibold text-rose-400">Copy failed</span>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <pre className="overflow-x-auto p-4 text-xs font-mono leading-6 text-slate-200 sm:text-sm whitespace-pre-wrap break-words custom-code-scroll">
        <code>{codeString}</code>
      </pre>
    </div>
  );
}

/**
 * Enterprise Markdown Renderer supporting Code Blocks, Lists, Quotes & Inline Highlights
 */
export default function MarkdownRenderer({ content = "", className = "" }) {
  if (!content) return null;

  // Auto-close unclosed markdown code blocks
  let safeContent = content;
  const fenceCount = (safeContent.match(/```/g) || []).length;
  if (fenceCount % 2 !== 0) {
    safeContent += "\n```";
  }

  return (
    <div className={`prose-custom w-full max-w-none text-sm leading-7 sm:text-base ${className}`}>
      <ReactMarkdown
        components={{
          code({ inline, className: codeClassName, children, ...props }) {
            const match = /language-(\w+)/.exec(codeClassName || "");
            const codeText = String(children).replace(/\n$/, "");
            const isCodeBlock = Boolean(match) || (!inline && codeText.includes("\n"));

            if (isCodeBlock) {
              return (
                <CodeBlock
                  language={match ? match[1] : ""}
                  codeString={codeText}
                />
              );
            }

            return (
              <code
                className="rounded-md bg-stone-100 dark:bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-400 border border-stone-200 dark:border-slate-700/60"
                {...props}
              >
                {children}
              </code>
            );
          },
          p({ children }) {
            return (
              <p className="mb-3.5 whitespace-pre-wrap leading-7 text-stone-700 dark:text-slate-300 last:mb-0">
                {children}
              </p>
            );
          },
          h1({ children }) {
            return (
              <h1 className="mb-3 mt-5 text-xl font-extrabold text-stone-950 dark:text-white first:mt-0 sm:text-2xl">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="mb-2.5 mt-4 text-lg font-bold text-stone-950 dark:text-white first:mt-0 sm:text-xl">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="mb-2 mt-3 text-base font-semibold text-stone-900 dark:text-slate-100 first:mt-0">
                {children}
              </h3>
            );
          },
          ul({ children }) {
            return (
              <ul className="my-3 list-disc space-y-1.5 pl-6 text-stone-700 dark:text-slate-300">
                {children}
              </ul>
            );
          },
          ol({ children }) {
            return (
              <ol className="my-3 list-decimal space-y-1.5 pl-6 text-stone-700 dark:text-slate-300">
                {children}
              </ol>
            );
          },
          li({ children }) {
            return <li className="leading-6">{children}</li>;
          },
          blockquote({ children }) {
            return (
              <blockquote className="my-3 rounded-r-xl border-l-4 border-amber-500/60 bg-amber-500/5 px-4 py-2 italic text-stone-700 dark:text-slate-300">
                {children}
              </blockquote>
            );
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-800 underline decoration-amber-500/40 underline-offset-2 transition hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {safeContent}
      </ReactMarkdown>
    </div>
  );
}
