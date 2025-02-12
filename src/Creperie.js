import * as React from "react";
const SvgCreperie = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="creperie_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 62.32 99.49"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".creperie_svg__cls-1,.creperie_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.creperie_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="creperie_svg__creperie">
      <path
        d="M2.79 30.09q-.03-.48-.03-.96c0-6.21 3.26-11.23 7.3-11.23 1.14 0 2.2.39 3.15 1.11.16-5.98 3.35-10.73 7.28-10.73 1.44 0 2.77.63 3.9 1.75 1.15-6.63 3.54-8.52 6.49-8.52s5.82 2.26 6.9 9.29c1.25-1.57 2.86-2.52 4.61-2.52 3.93 0 7.12 4.75 7.28 10.73.95-.72 2.01-1.11 3.15-1.11 4.04 0 7.4 4.97 7.3 11.23 0 .32.1 3.37-.94 3.37M31.16 55.05V60H10.37L1.53 31.93a.72.72 0 0 1 .7-.93h4.12c.76 0 1.51.03 2.25.1 4.94.43 9.47 2.27 13.15 5.1.14.1.27.21.41.32 5.51 4.41 9.01 11.07 9.01 18.53Z"
        className="creperie_svg__cls-1"
      />
      <path
        d="M60.79 31.93 51.96 60H31.17v-4.95c0-7.22 3.29-13.69 8.48-18.09.25-.23.51-.43.77-.64h.01c3.71-2.91 8.31-4.79 13.34-5.22.73-.07 1.47-.1 2.21-.1h4.12c.5 0 .84.47.7.93ZM34.85 96.3l23.37-34.56a.793.793 0 0 0-.66-1.24H5.78c-.64 0-1.01.71-.66 1.24L28.49 96.3c1.52 2.25 4.84 2.25 6.36 0Z"
        className="creperie_svg__cls-1"
      />
      <path
        d="M39.64 36.96c-5.19 4.4-8.48 10.87-8.48 18.09 0-7.46-3.5-14.12-9.01-18.53-.13-.11-.26-.22-.41-.32.03-.2.06-.4.08-.6 1.04-7.26 4.61-12.6 8.82-12.6 4.48 0 8.22 6.02 8.99 13.96ZM53.76 31.1c-5.03.43-9.63 2.31-13.34 5.22 2.18-6.41 6-10.68 9.35-10 1.83.36 3.21 2.14 3.99 4.78Z"
        className="creperie_svg__cls-1"
      />
      <path
        d="M22.15 36.52c-.13-.11-.26-.22-.41-.32a25.1 25.1 0 0 0-13.15-5.1c.77-2.76 2.17-4.63 4.05-5.01 3.27-.65 6.98 3.38 9.18 9.51.12.3.22.61.32.92Z"
        className="creperie_svg__cls-1"
      />
      <ellipse
        cx={11.38}
        cy={40}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <ellipse
        cx={21.65}
        cy={47.11}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <ellipse
        cx={15.11}
        cy={55.11}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <ellipse
        cx={50.68}
        cy={40.55}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <ellipse
        cx={40.41}
        cy={47.66}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <ellipse
        cx={46.94}
        cy={55.66}
        className="creperie_svg__cls-1"
        rx={1.01}
        ry={2}
      />
      <path
        d="m32.12 84.79 7.99 2.96M16.9 79.17l10.7 3.95M8.05 65.61l14.73 5.29M38.28 65.94l13.53 4.86"
        className="creperie_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgCreperie;
