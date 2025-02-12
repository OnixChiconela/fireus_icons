import * as React from "react";
const SvgBeachAccess = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="beach-access_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 101.89 95.89"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".beach-access_svg__cls-1{stroke-width:2px}.beach-access_svg__cls-1,.beach-access_svg__cls-2,.beach-access_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.beach-access_svg__cls-1,.beach-access_svg__cls-3{stroke-linecap:round}.beach-access_svg__cls-2,.beach-access_svg__cls-3{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="beach-access_svg__beach-access">
      <path
        d="M61.5 29.32v30h-10v10h-10v-10h-30v-30z"
        className="beach-access_svg__cls-2"
      />
      <path
        d="M1.5 19.32h70v10h-70zM1.5 59.32h40v10h-40zM51.5 59.32h20v10h-20zM41.5 59.32h10v10h-10z"
        className="beach-access_svg__cls-2"
      />
      <path
        d="M41.5 59.32h10v10h-10zM41.5 62.32h10M41.5 66.32h10M41.5 39.32h10v20h-10zM15.5 39.32h22v16h-22zM1.44 84.44l4.97-1.48c6.77-2.01 16.09-2.55 24.3-1.41l13.18 1.83c4.86.68 10.27.66 15.1-.04l12.22-1.78c7.93-1.15 17-.73 23.81 1.12l6.47 1.75M1.44 94.44l4.97-1.48c6.77-2.01 16.09-2.55 24.3-1.41l13.18 1.83c4.86.68 10.27.66 15.1-.04l12.22-1.78c7.93-1.15 17-.73 23.81 1.12l6.47 1.75"
        className="beach-access_svg__cls-2"
      />
      <path
        d="m97.07 4.39-.86.88M87.19 14.45l-.86.88M97.17 15.23l-.88-.86M87.11 5.35l-.88-.86M100.56 9.77l-2.95.03M85.79 9.91l-2.95.03M94.06 7.45c.67.65 1 1.51 1.01 2.37 0 .86-.31 1.73-.96 2.39s-1.51 1-2.37 1.01c-.86 0-1.73-.31-2.39-.96s-1-1.51-1.01-2.37c0-.86.31-1.73.96-2.39s1.51-1 2.37-1.01c.86 0 1.73.31 2.39.96ZM91.61 1l.04 2.95M91.75 15.77l.04 2.94"
        className="beach-access_svg__cls-1"
      />
      <path
        d="M86.5 39.32h0c-.59 0-1.11.39-1.27.96l-.65 2.31c-.24.85-.57 1.68-.92 2.49A25.8 25.8 0 0 0 81.5 55.4v12.14c0 .98.8 1.78 1.78 1.78h6.44c.98 0 1.78-.8 1.78-1.78V55.29c0-3.49-.72-6.94-2.12-10.13-.35-.8-.67-1.6-.91-2.44l-.7-2.44c-.16-.57-.68-.96-1.27-.96ZM86.5 64.32v1"
        className="beach-access_svg__cls-3"
      />
    </g>
  </svg>
);
export default SvgBeachAccess;
