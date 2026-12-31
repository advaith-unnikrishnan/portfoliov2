"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";

// Adapted from 21st.dev's "Reading progress" (xevrion): the time left counts
// down as the bar fills. Measured against the article, not the whole page.
export default function ReadingBar({ minutes }) {
  const bar = useRef(null);
  const [left, setLeft] = useState(minutes);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.querySelector(".post");
      if (!article) return;
      const { top, height } = article.getBoundingClientRect();
      const start = top + window.scrollY;
      const range = Math.max(1, start + height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / range));
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      setLeft(
        progress > 0.995 ? 0 : Math.max(1, Math.ceil(minutes * (1 - progress))),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [minutes]);
  return (
    <div className="reading-bar">
      <Link href="/blog" className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> all posts
      </Link>
      <span>{left ? `${left} min left` : "that’s all"}</span>
      <i ref={bar} aria-hidden="true" />
    </div>
  );
}
