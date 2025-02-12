import * as React from "react";
const SvgMusic = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="music_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 79 91.27"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".music_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="music_svg__music">
      <path d="M17.5 82.27v-70.5l60-10v70.5" className="music_svg__cls-1" />
      <circle cx={9.5} cy={81.77} r={8} className="music_svg__cls-1" />
      <circle cx={69.5} cy={71.77} r={8} className="music_svg__cls-1" />
      <path d="m17.5 31.77 60-10" className="music_svg__cls-1" />
    </g>
  </svg>
);
export default SvgMusic;
