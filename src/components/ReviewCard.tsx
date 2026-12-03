"use client";

import { useState } from "react";
import Image from "next/image";

const CHAR_LIMIT = 280;

interface Review {
  name: string;
  timeAgo: string;
  text: string;
  googleReviewUrl?: string;
  avatarSrc?: string;
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-label="Google">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.1 22.56 15.4 22.56 12.25z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="#FBBC04" className="h-[18px] w-[18px]">
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.6-4.1 6.1-.6z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewCard({
  review,
  color,
  googleReviewsUrl,
}: {
  review: Review;
  color: string;
  googleReviewsUrl: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > CHAR_LIMIT;
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const displayText =
    isLong && !expanded ? review.text.slice(0, CHAR_LIMIT).trimEnd() + "…" : review.text;

  return (
    <figure className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      {/* Card header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          {review.avatarSrc ? (
            <Image src={review.avatarSrc} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: color }}>
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-zinc-900">{review.name}</p>
            {review.timeAgo ? <p className="text-xs text-zinc-500">{review.timeAgo}</p> : null}
          </div>
        </div>
        <GoogleG />
      </div>

      {/* Stars */}
      <div className="mt-3">
        <Stars />
      </div>

      {/* Review text */}
      <blockquote className="mt-3 flex-1 text-sm leading-6 text-zinc-600 whitespace-pre-line">
        {displayText}
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-1 font-semibold text-[#1a73e8] hover:underline focus:outline-none"
          >
            {expanded ? " Show less" : " Read more"}
          </button>
        )}
      </blockquote>

      {/* Footer link */}
      <a
        href={review.googleReviewUrl ?? googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-xs text-[#1a73e8] hover:underline"
      >
        View on Google
        <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 1H2a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1V8.5M10 1h5m0 0v5m0-5L7 9"/>
        </svg>
      </a>
    </figure>
  );
}
