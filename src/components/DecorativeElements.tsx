import React from 'react';
import './DecorativeElements.css';

interface PageHeroBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
  aside?: React.ReactNode;
}

export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  eyebrow,
  title,
  subtitle,
  badge,
  aside,
}) => {
  return (
    <section className="page-banner">
      {/* Organic layered blush & rose shapes */}
      <div className="page-banner__shapes" aria-hidden="true">
        <svg
          className="page-banner__blob page-banner__blob--top"
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M420 20C510 55 585 130 575 235C565 340 465 390 355 375C245 360 175 290 110 215C45 140 15 65 95 25C175 -15 330 -15 420 20Z"
            fill="#EABCC5"
            fillOpacity="0.34"
          />
        </svg>

        <svg
          className="page-banner__blob page-banner__blob--bottom"
          viewBox="0 0 420 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M55 85C120 15 245 -15 335 45C425 105 415 225 335 280C255 335 120 305 55 245C-10 185 -10 155 55 85Z"
            fill="#D58F9E"
            fillOpacity="0.14"
          />
        </svg>

        {/* Subtle botanical line-art accent */}
        <svg
          className="page-banner__botanical"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M110 198C110 140 118 85 154 34"
            stroke="#B9677E"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M114 148C86 142 66 122 62 96C88 100 108 118 114 148Z"
            stroke="#B9677E"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            fill="#EABCC5"
            fillOpacity="0.22"
          />
          <path
            d="M122 114C148 108 168 88 174 62C148 66 128 84 122 114Z"
            stroke="#B9677E"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            fill="#F8E1E3"
            fillOpacity="0.4"
          />
          <circle cx="156" cy="30" r="6" stroke="#B9677E" strokeOpacity="0.34" strokeWidth="1.4" />
        </svg>
      </div>

      <div className="container page-banner__inner">
        <div className="page-banner__content">
          <div className="page-banner__top-row">
            <span className="page-banner__eyebrow">{eyebrow}</span>
            {badge && <span className="page-banner__badge">{badge}</span>}
          </div>
          <h1 className="page-banner__title">{title}</h1>
          <p className="page-banner__subtitle">{subtitle}</p>
        </div>

        {aside && <div className="page-banner__aside">{aside}</div>}
      </div>
    </section>
  );
};

export const BotanicalDivider: React.FC = () => (
  <div className="botanical-divider" aria-hidden="true">
    <span className="botanical-divider__line" />
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 24V6M14 16C9.5 15.5 7 12.5 7 8.5C11 9 13.5 11.5 14 16ZM14 12.5C18.5 12 21 9 21 5C17 5.5 14.5 8 14 12.5Z"
        stroke="#B9677E"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className="botanical-divider__line" />
  </div>
);
