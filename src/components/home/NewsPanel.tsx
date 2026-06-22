"use client";

import { useEffect, useState } from "react";
import { newsConfig } from "@/lib/config";

export function NewsPanel() {
  const { slides, tabs, articles, viewAllLabel, viewAllUrl } = newsConfig;
  const [activeTab, setActiveTab] = useState("TẤT CẢ");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const filtered =
    activeTab === "TẤT CẢ"
      ? articles
      : articles.filter((a) => a.category === activeTab);

  const slide = slides[slideIndex];

  return (
    <section className="portal-card portal-news">
      <div className="portal-slider">
        <div
          className="portal-slider-bg"
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
        <div className="portal-slider-overlay" />
        <div className="portal-slider-content">
          <h3 className="portal-slider-title">{slide.title}</h3>
          <p className="portal-slider-sub">{slide.subtitle}</p>
        </div>
        {slides.length > 1 && (
          <div className="portal-slider-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`portal-slider-dot${i === slideIndex ? " is-active" : ""}`}
                onClick={() => setSlideIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="portal-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`portal-tab${activeTab === tab ? " is-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <ul className="portal-article-list">
        {filtered.map((item) => (
          <li key={item.id}>
            <a href={item.url} className="portal-article-row">
              <span className={`portal-tag is-${item.tagStyle}`}>{item.tag}</span>
              <span className="portal-article-title">{item.title}</span>
              <span className="portal-article-date">{item.date}</span>
            </a>
          </li>
        ))}
      </ul>

      <a href={viewAllUrl} className="portal-view-all">
        {viewAllLabel} →
      </a>
    </section>
  );
}
