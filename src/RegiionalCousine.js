import * as React from "react";
const SvgRegiionalCousine = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="regiional_cousine_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 63.4 83.46"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".regiional_cousine_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px;stroke-linecap:round}"
        }
      </style>
    </defs>
    <g
      id="regiional_cousine_svg__regiional_cousine"
      data-name="regiional cousine"
    >
      <path
        d="M52.96 52.96c-5.41 5.31-12.82 9-21 9-.07 0-.14 0-.21-.01-16.47-.1-29.79-13.49-29.79-29.99 0-8.15 3.72-15.59 9-21"
        style={{
          strokeLinecap: "square",
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
        }}
      />
      <path
        d="M32.01 81.7c2.44-2.52 3.94-5.96 3.94-9.74s-1.57-7.37-4.1-9.9M48.66 17.64c3.68 4.29 5.42 9.58 5.3 14.8-.15 6.03-2.74 11.98-7.69 16.22s-11.22 5.89-17.2 5.12a21.92 21.92 0 0 1-13.82-7.5 21.88 21.88 0 0 1-5.27-15.43c.3-5.81 2.89-11.5 7.66-15.59s10.78-5.78 16.58-5.19c5.4.56 10.62 3.11 14.45 7.57ZM15.25 46.27 47.9 18.29M11.96 81.96h40M53.96 53.96l7.94 7.94M1.5 1.5l7.46 7.46 1 1"
        className="regiional_cousine_svg__cls-2"
      />
      <ellipse
        cx={31.96}
        cy={31.96}
        className="regiional_cousine_svg__cls-2"
        rx={8}
        ry={22}
        transform="rotate(-40.6 31.96 31.952)"
      />
    </g>
  </svg>
);
export default SvgRegiionalCousine;
