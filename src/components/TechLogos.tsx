import React from "react";
import type { SkillLogoId } from "@/data/portfolio";

export function TechLogo({
  id,
  className = "h-8 w-8",
}: {
  id: SkillLogoId;
  className?: string;
}) {
  switch (id) {
    case "python":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3c-3.2 0-4 .9-4 3v2h5v1H6.5C4.5 9 3 10.3 3 13s1.2 4 3.5 4H8v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.4 0 2.5-1 2.5-2.4V6c0-2.1-.9-3-5.5-3Z"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M12 21c3.2 0 4-.9 4-3v-2h-5v-1h6.5c2 0 3.5-1.3 3.5-4s-1.2-4-3.5-4H16v2.2c0 1.6-1.3 2.8-3 2.8H9c-1.4 0-2.5 1-2.5 2.4V18c0 2.1.9 3 5.5 3Z"
            fill="#FAA85F"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <circle cx="9.8" cy="5.8" r="0.9" fill="#FBF2DE" />
          <circle cx="14.2" cy="18.2" r="0.9" fill="#241418" />
        </svg>
      );
    case "typescript":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M7.2 11.2h5M9.7 11.2v6.6M18 11.8c-.5-.4-1.2-.7-2-.7-1.1 0-1.8.6-1.8 1.5 0 2 3.9 1.4 3.9 3.6 0 1.1-.9 1.8-2.2 1.8-.9 0-1.7-.3-2.3-.8"
            stroke="#FBF2DE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="9" fill="#241418" stroke="#241418" strokeWidth="1.5" />
          <path
            d="M8.5 16V8l7.8 9.6M15.5 8v4.5"
            stroke="#FBF2DE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="#CD7F64" stroke="#241418" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#241418" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#241418"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "rust":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="7.5" fill="#CD7F64" stroke="#241418" strokeWidth="1.5" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9 15.5v-7h3.6a2.1 2.1 0 0 1 0 4.2H9m3.2 0 2.6 2.8"
            stroke="#FBF2DE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="9" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <path
            d="M13 6.5 8 13h4l-1 4.5 5-6.5h-4l1-4.5Z"
            fill="#241418"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "django":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M11 6.5v10.2c-.8.3-1.6.4-2.4.4-2 0-3.1-1-3.1-2.8 0-1.9 1.3-3 3.2-3 .4 0 .8.1 1.1.2M15.2 9.5v6.4c0 2-.9 3-2.6 3.5M15.2 6.8v.8"
            stroke="#FBF2DE"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
            fill="#F3E4C6"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 12h4.2c0-1.8-.9-2.8-2.1-2.8-1.3 0-2.1 1.1-2.1 2.8 0 1.8.9 2.8 2.2 2.8.8 0 1.4-.3 1.8-.8M13 9.4l4.5 5.2M17.5 9.4 13 14.6"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "onnx":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3.4" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
        </svg>
      );
    case "opencv":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="6.8" r="3.4" fill="#CD7F64" stroke="#241418" strokeWidth="1.5" />
          <circle cx="7.2" cy="16" r="3.4" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <circle cx="16.8" cy="16" r="3.4" fill="#5E4A6C" stroke="#241418" strokeWidth="1.5" />
        </svg>
      );
    case "scikit":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="14.5" cy="9.5" r="5.5" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <circle cx="8" cy="15.5" r="4.2" fill="#5E4A6C" stroke="#241418" strokeWidth="1.5" />
        </svg>
      );
    case "postgresql":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#5E4A6C" stroke="#241418" strokeWidth="1.5" />
          <path
            d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"
            stroke="#FBF2DE"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "sqlite":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="3"
            fill="#F3E4C6"
            stroke="#241418"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 16.5c2.2-5 5.5-8.5 9.5-10-1.5 4-4.5 7.5-9.5 10Z"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "firebase":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M6.5 17.5 8 5.2l3.8 5.3L14.6 7l2.9 10.5L12 20.5l-5.5-3Z"
            fill="#FAA85F"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M6.5 10.5c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 1.5 4.3 1.2 1-.2 1.8-.8 2.2-1.7-1 2.5-3 3.5-5.5 2.5-1.8-.7-2.8-1.5-4.3-1.2-1 .2-1.8.8-2.2 1.7ZM3.5 16.5c1-2.5 3-3.5 5.5-2.5 1.8.7 2.8 1.5 4.3 1.2 1-.2 1.8-.8 2.2-1.7-1 2.5-3 3.5-5.5 2.5-1.8-.7-2.8-1.5-4.3-1.2-1 .2-1.8.8-2.2 1.7Z"
            fill="#CD7F64"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M3.5 13.5h15.2c1 0 1.8-.4 2.3-1.3-.8-.5-1.7-.5-2.2 0 .1-.9-.3-1.7-1-2.2-.6.6-.7 1.5-.3 2.3H3.5v1.2Z"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M4 13.5c0 3.2 2.8 5.2 6.8 5.2 4.3 0 7.4-2.1 8.5-5.2H4Z"
            fill="#5E4A6C"
            stroke="#241418"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="6" y="10" width="2.4" height="2.4" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <rect x="9.2" y="10" width="2.4" height="2.4" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <rect x="12.4" y="10" width="2.4" height="2.4" fill="#FAA85F" stroke="#241418" strokeWidth="1.5" />
          <rect x="9.2" y="6.8" width="2.4" height="2.4" fill="#CD7F64" stroke="#241418" strokeWidth="1.5" />
        </svg>
      );
  }
}
