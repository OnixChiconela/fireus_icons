import * as React from "react";
const SvgFishAndChips = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="fish-and-chips_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 82.44 78.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".fish-and-chips_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="fish-and-chips_svg__fish_and_chips" data-name="fish and chips">
      <path
        d="M50.33 30.06 44.94 57H33.98c-1.68 0-3.04 1.36-3.04 3.04v13.92c0 1.68 1.36 3.04 3.04 3.04H10.94L1.55 30.06c-.31-1.58.9-3.06 2.51-3.06h16.89l1.75 7 .24.98 2.89 11.59c.03.11.19.11.22 0L28.94 35l2-8h16.88c1.61 0 2.82 1.48 2.51 3.06Z"
        className="fish-and-chips_svg__cls-1"
      />
      <path
        d="M80.94 60.04v13.92c0 1.68-1.36 3.04-3.04 3.04H33.98c-1.68 0-3.04-1.36-3.04-3.04V60.04c0-1.68 1.36-3.04 3.04-3.04H77.9c.68 0 1.3.22 1.8.6.75.55 1.24 1.44 1.24 2.44ZM5.94 13h6v14h-6z"
        className="fish-and-chips_svg__cls-1"
      />
      <path
        d="M11.94 7h6v20h-6zM22.94 15v19h-.24l-1.75-7h-3.01V15zM28.94 9v26l-2.89 11.57c-.03.11-.19.11-.22 0l-2.89-11.59V9zM39.97 9.06h6v17.63h-6zM33.97 1.5h6v25.19h-6zM28.97 11.57 28.94 34l2.02-7.31h3.01V11.57zM54.94 61h3a9 9 0 0 1 9 9h-21a9 9 0 0 1 9-9ZM56.94 70l7-6M56.94 70l-8-6M56.94 70v-9"
        className="fish-and-chips_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgFishAndChips;
