import * as React from "react";
const SvgTapas = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="tapas_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 102.78 83.66"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".tapas_svg__cls-1,.tapas_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.tapas_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="tapas_svg__tapas">
      <path
        d="M21.5 25.66c-.11 0-.22 0-.33.01-5.79.19-10.35 3.93-10.16 8.35.15 3.51 3.23 6.38 7.4 7.31.98.23 2.02.34 3.09.33.11 0 .22 0 .33-.01.89-.03 1.76-.14 2.58-.34 4.51-1.02 7.74-4.27 7.58-8.01-.17-4.33-4.84-7.7-10.49-7.64Zm3.5 11.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5Z"
        className="tapas_svg__cls-1"
      />
      <circle cx={25} cy={33.66} r={3.5} className="tapas_svg__cls-1" />
      <path d="M21.5 25.66v-24" className="tapas_svg__cls-2" />
      <circle cx={8} cy={76.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={18} cy={68.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={27} cy={74.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={36} cy={76.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={32} cy={66.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={7} cy={65.66} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={25} cy={33.66} r={3.5} className="tapas_svg__cls-1" />
      <path
        d="M38 51.43c0 2.71-1.54 5.9-4.08 10.73H9.08C6.54 57.33 5 54.14 5 51.43c0-5.25 5.78-9.25 13.41-10.1.98.23 2.02.34 3.09.33.11 0 .22 0 .33-.01.89-.03 1.76-.14 2.58-.34C32.13 42.12 38 46.14 38 51.43ZM4.4 62.16h34.2c1.6 0 2.9 1.3 2.9 2.9v9.7c0 4.08-3.32 7.4-7.4 7.4H8.9c-4.08 0-7.4-3.32-7.4-7.4v-9.7c0-1.6 1.3-2.9 2.9-2.9ZM81.28 26.5c-.11 0-.22 0-.33.01-5.79.19-10.35 3.93-10.16 8.35.15 3.51 3.23 6.38 7.4 7.31.98.23 2.02.34 3.09.33.11 0 .22 0 .33-.01.89-.03 1.76-.14 2.58-.34 4.51-1.02 7.74-4.27 7.58-8.01-.17-4.33-4.84-7.7-10.49-7.64Zm3.5 11.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5Z"
        className="tapas_svg__cls-1"
      />
      <circle cx={84.78} cy={34.5} r={3.5} className="tapas_svg__cls-1" />
      <path d="M81.28 25.5v-24" className="tapas_svg__cls-2" />
      <circle cx={67.78} cy={76.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={77.78} cy={68.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={86.78} cy={74.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={95.78} cy={76.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={91.78} cy={66.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={66.78} cy={65.5} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={84.78} cy={34.5} r={3.5} className="tapas_svg__cls-1" />
      <path
        d="M64.18 62h34.2c1.6 0 2.9 1.3 2.9 2.9v9.7c0 4.08-3.32 7.4-7.4 7.4h-25.2c-4.08 0-7.4-3.32-7.4-7.4v-9.7c0-1.6 1.3-2.9 2.9-2.9Z"
        className="tapas_svg__cls-1"
      />
      <path
        d="M98.5 62.16h-34v-19h34v3.92c0 1.3-.87 2.44-2.12 2.78l-7.21 2c-1.17.32-1.11 2 .08 2.24l6.92 1.37c1.35.27 2.32 1.45 2.32 2.83v3.85Z"
        className="tapas_svg__cls-1"
      />
      <ellipse
        cx={71.5}
        cy={54.16}
        className="tapas_svg__cls-1"
        rx={3}
        ry={4}
      />
      <circle cx={83.72} cy={48.02} r={0.5} className="tapas_svg__cls-1" />
      <circle cx={87.72} cy={58.02} r={0.5} className="tapas_svg__cls-1" />
    </g>
  </svg>
);
export default SvgTapas;
