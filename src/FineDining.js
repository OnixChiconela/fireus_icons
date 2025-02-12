import * as React from "react";
const SvgFineDining = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="fine-dining_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 100 64"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".fine-dining_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="fine-dining_svg__fine_dining" data-name="fine-dining">
      <path
        d="M10 62.5h80M90 62.5H11c0-10.91 4.42-20.78 11.57-27.93 1.1-1.1 2.27-2.14 3.5-3.11.48-.03.95-.09 1.42-.17.81.14 1.65.21 2.51.21.36 0 .72-.01 1.07-.04 4.54-.32 8.52-2.66 11.05-6.13.38-.52.73-1.07 1.03-1.64 2.38-.46 4.84-.69 7.35-.69 10.91 0 20.78 4.42 27.93 11.57S90 51.59 90 62.5Z"
        className="fine-dining_svg__cls-1"
      />
      <path
        d="M45 4.85V16.5c0 2.6-.67 5.06-1.85 7.19-.3.57-.65 1.12-1.03 1.64a15 15 0 0 1-7.23 5.35c-1.21.42-2.49.69-3.82.78-.35.03-.71.04-1.07.04a14.881 14.881 0 0 1-5.35-.99C19.01 28.36 15 22.89 15 16.5V4.85C15 3 16.5 1.5 18.35 1.5h23.3C43.5 1.5 45 3 45 4.85Z"
        className="fine-dining_svg__cls-1"
      />
      <path
        d="m15 13.5.08.03c.58.21 1.15.48 1.63.88 1.97 1.61 4.5 1.97 6.75.93l.75-.35c3.47-1.61 7.47-1.57 10.91.1l.49.24c1.98.96 4.2.83 6.07-.31.88-.54 1.78-1.03 2.76-1.33l.57-.18M50 17v5.5M60 15.5H46M11 62.5H0M90 62.5h10M40 59.69v.75c0 1.14-.92 2.06-2.06 2.06H22.06c-1.14 0-2.06-.92-2.06-2.06v-.75c0-1.21.98-2.19 2.19-2.19H27v-26h6.5v26h4.31c1.21 0 2.19.98 2.19 2.19ZM62.76 31.03c4.29 1.97 8.17 4.69 11.47 7.99 4.6 4.6 8.07 10.32 9.96 16.73"
        className="fine-dining_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgFineDining;
