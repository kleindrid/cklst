import { useState } from 'react';
import type { ChatMessage } from '../data/stories';

interface ChatBlockProps {
  messages: ChatMessage[];
}

function ChatBubbleImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mb-2 flex h-32 w-44 items-center justify-center rounded-xl bg-[#f4f1ea] px-3 text-center text-xs text-[#6b6860] border border-[#1d3c6a]/10">
        {alt}
      </div>
    );
  }

  return (
    <div className="mb-2 overflow-hidden rounded-xl bg-white">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="block w-44 sm:w-52 h-auto object-contain"
      />
    </div>
  );
}

export function ChatBlock({ messages }: ChatBlockProps) {
  return (
    <div
      className="my-6 sm:my-7 space-y-2 py-1"
      role="group"
      aria-label="Message exchange"
    >
      {messages.map((msg, index) => {
        const prev = index > 0 ? messages[index - 1] : null;
        const showSender =
          !prev ||
          prev.sender !== msg.sender ||
          prev.direction !== msg.direction;
        const isSent = msg.direction === 'sent';
        const isBlank = msg.text.trim().length === 0 && !msg.imageSrc;

        return (
          <div
            key={msg.id}
            className={`flex flex-col ${isSent ? 'items-end' : 'items-start'} ${
              showSender && index > 0 ? 'pt-1.5' : ''
            }`}
          >
            {showSender && (
              <span
                className={`mb-1 px-1 text-[11px] font-reading tracking-wide text-[#6b6860] ${
                  isSent ? 'text-right' : 'text-left'
                }`}
              >
                {msg.sender}
              </span>
            )}

            <div
              className={`max-w-[82%] sm:max-w-[75%] ${
                msg.imageSrc ? 'p-2.5' : 'px-3.5 py-2'
              } text-[14.5px] sm:text-[15px] leading-snug font-reading transition-colors ${
                isSent
                  ? msg.draft
                    ? 'rounded-2xl rounded-br-xs border border-dashed border-[#2d5587]/35 bg-[#edf2f7]/60 text-[#526072]'
                    : 'rounded-2xl rounded-br-xs border border-[#2d5587]/18 bg-[#dce6f2]/85 text-[#172334]'
                  : 'rounded-2xl rounded-bl-xs border border-[#1d3c6a]/10 bg-[#eae4d8]/90 text-[#191a1e]'
              }`}
            >
              {msg.imageSrc && (
                <ChatBubbleImage
                  src={msg.imageSrc}
                  alt={msg.imageAlt || 'Attached image'}
                />
              )}

              {isBlank ? (
                <span
                  className="inline-block min-w-[2rem] text-center text-[#7b776e] tracking-widest"
                  aria-label="Empty message"
                >
                  &nbsp;
                </span>
              ) : (
                msg.text.trim().length > 0 && (
                  <span className={msg.imageSrc ? 'block px-1' : ''}>
                    {msg.text}
                  </span>
                )
              )}
            </div>

            {msg.meta && (
              <span className="mt-0.5 px-1 text-[10px] font-reading text-[#7c7970]">
                {msg.meta}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
