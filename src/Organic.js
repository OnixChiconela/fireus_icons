import * as React from "react";
const SvgOrganic = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="organic_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 71.92 82"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".organic_svg__cls-1,.organic_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.organic_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="organic_svg__organic">
      <path
        d="M30 69.5s29 5 31.01-17.89c.86-9.74-13.34-16.54-20.16-20.25-2.91-1.59-6.01-2.81-9.19-3.74-4-1.17-10.31-3.39-11.66-6.1"
        className="organic_svg__cls-1"
      />
      <path
        d="M28 12.5c-1-2.5-2.97-3.2-4-5-1.37-2.41-1.13-6-3.5-6C16.36 1.5 13 6.2 13 12s3.36 10.5 7.5 10.5 9.65-4.62 7.5-10Z"
        className="organic_svg__cls-1"
      />
      <path d="M22.01 16.86S18 13.5 19 11.5" className="organic_svg__cls-2" />
      <path
        d="M18.21 80.5h-6.78C5.17 80.5.47 75.07 1.7 69.26l.12-.59c.87-4.14 4.53-7.16 8.85-7.52.9-.08 1.8.02 2.69.18l14.53 2.61c1.81.32 3.11 1.82 3.11 3.56 0 2.17-1.85 3.93-4.14 3.93l-13.76.05c-1.34 0-1.69 1.76-.44 2.23l6.48 3.37c1.75.91 1.07 3.42-.93 3.42ZM40.85 31.36s.17-7.65 10.16-9.75"
        className="organic_svg__cls-1"
      />
      <path
        d="M62.8 22.33c2.02-2.21 1.78-4.48 3.08-6.36 1.75-2.53 5.46-4.06 4.33-6.37-1.99-4.04-8.31-4.99-14.11-2.13s-8.9 8.45-6.91 12.49 9.26 7.13 13.61 2.38Z"
        className="organic_svg__cls-1"
      />
      <path d="M54 18.5c6-7 8-6 8-6" className="organic_svg__cls-2" />
    </g>
  </svg>
);
export default SvgOrganic;
