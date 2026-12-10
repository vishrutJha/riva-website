import { useId } from "react";

export function RivaMark({ className = "", title = "Riva Skin, Hair and Aesthetics" }) {
  const rawId = useId();
  const id = rawId.replace(/:/g, "");
  const outerGradient = `riva-outer-${id}`;
  const innerGradient = `riva-inner-${id}`;

  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <g fill="none">
        <path
          strokeWidth="3.5"
          stroke={`url(#${outerGradient})`}
          d="M91.75 50c0 23.058-18.692 41.75-41.75 41.75S8.25 73.058 8.25 50 26.942 8.25 50 8.25 91.75 26.942 91.75 50z"
        />
        <path
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="3.5"
          stroke={`url(#${innerGradient})`}
          d="M42.096 47.948C37.33 43.79 29.328 43.043 26 43.277c0 15.718 11.999 23.673 23.998 23.778m0 0c12.117.106 24.233-7.79 23.999-23.778-7.034-.208-12.256 1.589-16 4.577m-7.999 19.201c-6.014-5.649-14.434-20.368 0-34.055 2.784 2.452 8.28 8.84 8 14.773v.08m-8 19.202c0-7.25 2.266-14.624 8-19.201"
        />
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            y2="75.925"
            x2="100.278"
            y1="10"
            x1="10"
            id={outerGradient}
          >
            <stop stopColor="#EDA827" />
            <stop stopColor="#FFDD9D" offset=".505" />
            <stop stopColor="#EDA827" offset=".969" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            y2="74.509"
            x2="66.329"
            y1="33"
            x1="26"
            id={innerGradient}
          >
            <stop stopColor="#EDA827" />
            <stop stopColor="#FFDD9D" offset=".505" />
            <stop stopColor="#EDA827" offset=".969" />
          </linearGradient>
        </defs>
      </g>
    </svg>
  );
}

export function BrandLockup({ href = "/", compact = false, theme = "dark" }) {
  return (
    <a
      className={`riva-brand riva-brand-${theme} ${compact ? "riva-brand-compact" : ""}`}
      href={href}
    >
      <RivaMark className="riva-brand-mark" />
      <span className="riva-brand-copy">
        <strong>RIVA</strong>
        <small>SKIN · HAIR · AESTHETICS</small>
      </span>
    </a>
  );
}
