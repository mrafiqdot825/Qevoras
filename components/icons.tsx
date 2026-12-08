import React from "react";

export type IconName =
  | "code"
  | "brain"
  | "globe"
  | "smartphone"
  | "layers"
  | "workflow"
  | "cloud"
  | "arrowRight"
  | "arrowUpRight"
  | "check"
  | "shield"
  | "sparkles"
  | "menu"
  | "close"
  | "mail"
  | "mapPin"
  | "clock"
  | "linkedin"
  | "github"
  | "instagram"
  | "facebook"
  | "x";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className = "", ...props }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    ...props,
  };

  switch (name) {
    case "code":
      return (
        <svg {...shared}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case "brain":
      return (
        <svg {...shared}>
          <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5" />
          <path d="M12 4.5a2.5 2.5 0 0 1 4.96-.46 2.5 2.5 0 0 1 1.98 3 2.5 2.5 0 0 1 1.32 4.24 3 3 0 0 1-.34 5.58 2.5 2.5 0 0 1-2.96 3.08A2.5 2.5 0 0 1 12 19.5" />
          <path d="M12 4.5v15" />
          <path d="M9 10h3" />
          <path d="M12 14h3" />
        </svg>
      );
    case "globe":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14.5 14.5 0 0 1 4 9.5 14.5 14.5 0 0 1-4 9.5 14.5 14.5 0 0 1-4-9.5 14.5 14.5 0 0 1 4-9.5z" />
        </svg>
      );
    case "smartphone":
      return (
        <svg {...shared}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <line x1="10.5" y1="18" x2="13.5" y2="18" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <polygon points="12 2.5 2.5 7.5 12 12.5 21.5 7.5 12 2.5" />
          <polyline points="2.5 12.5 12 17.5 21.5 12.5" />
          <polyline points="2.5 17 12 22 21.5 17" />
        </svg>
      );
    case "workflow":
      return (
        <svg {...shared}>
          <rect x="3" y="3.5" width="6" height="6" rx="1.5" />
          <rect x="15" y="3.5" width="6" height="6" rx="1.5" />
          <rect x="9" y="14.5" width="6" height="6" rx="1.5" />
          <path d="M6 9.5v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2" />
          <line x1="12" y1="13.5" x2="12" y2="14.5" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...shared}>
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.93A5.5 5.5 0 0 1 16.8 8.5 3.75 3.75 0 0 1 17.5 19Z" />
        </svg>
      );
    case "arrowRight":
      return (
        <svg {...shared}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="13 6 19 12 13 18" />
        </svg>
      );
    case "arrowUpRight":
      return (
        <svg {...shared}>
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="8 7 17 7 17 16" />
        </svg>
      );
    case "check":
      return (
        <svg {...shared}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 2.5 4.5 5.5v6c0 5.2 3.2 8.7 7.5 10 4.3-1.3 7.5-4.8 7.5-10v-6L12 2.5Z" />
          <polyline points="9 12 11.2 14.2 15.5 9.8" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...shared}>
          <path d="M12 3l1.6 4.8L18.4 9.4l-4.8 1.6L12 15.8l-1.6-4.8L5.6 9.4l4.8-1.6L12 3z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...shared}>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      );
    case "close":
      return (
        <svg {...shared}>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      );
    case "mail":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </svg>
      );
    case "mapPin":
      return (
        <svg {...shared}>
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "clock":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...shared} strokeWidth={1.5}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "github":
      return (
        <svg {...shared} strokeWidth={1.5}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...shared} strokeWidth={1.5}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...shared} strokeWidth={1.5}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "x":
      return (
        <svg {...shared} strokeWidth={1.6}>
          <path d="M4 4l16 16" />
          <path d="M20 4L4 20" />
        </svg>
      );
  }
}
