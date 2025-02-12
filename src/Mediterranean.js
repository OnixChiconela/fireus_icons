import * as React from "react";
const SvgMediterranean = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="mediterranean_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 86.84"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".mediterranean_svg__cls-1,.mediterranean_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.mediterranean_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="mediterranean_svg__mediterranean">
      <path
        d="M81.5 45.34v9.94l-7.09 21.31a12.775 12.775 0 0 1-12.13 8.75H20.72c-5.51 0-10.39-3.52-12.13-8.75L1.5 55.28v-9.94zM78.5 45.34h-74c0-8.21 5.82-15.06 13.56-16.66 2.12-4.28 6.24-7.41 11.14-8.16.75-.12 1.52-.18 2.3-.18.67 0 1.33.04 1.97.13 2.74.36 5.26 1.47 7.33 3.12.05.03.1.07.15.11a14.866 14.866 0 0 1 11.27-4.34c6.01.28 11.1 4.11 13.22 9.44 7.49 1.78 13.06 8.51 13.06 16.54Z"
        className="mediterranean_svg__cls-1"
      />
      <path
        d="M24.5 42.34c0-3.31-1.46-6-3.25-6s-3.25 2.69-3.25 6M34.5 32.34c0-3.31-1.46-6-3.25-6s-3.25 2.69-3.25 6M54.5 32.34c0-3.31-1.46-6-3.25-6s-3.25 2.69-3.25 6M44.25 42.34c0-3.31-1.46-6-3.25-6s-3.25 2.69-3.25 6M64.25 42.34c0-3.31-1.46-6-3.25-6s-3.25 2.69-3.25 6"
        className="mediterranean_svg__cls-1"
      />
      <path
        d="M2.07 55.9c39.29.14 49.37 0 49.37 0M73.31 74.91l-23.1.06M41.5 7.74v15.44c-.24.14-.47.27-.7.41a14.87 14.87 0 0 0-7.33-3.12c-.64-.09-1.3-.13-1.97-.13-.78 0-1.55.06-2.3.18-.18-.02-.36-.04-.54-.05L26.04 8.81c-.29-1.26.93-2.43 2.62-2.55l9.58-.71c1.74-.13 3.26.89 3.26 2.19ZM42.61 21.39 41.5 4c0-.95.85-1.74 1.97-1.81l11.31-.69c1.36-.09 2.43.95 2.19 2.09L53.82 18.4"
        className="mediterranean_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgMediterranean;
