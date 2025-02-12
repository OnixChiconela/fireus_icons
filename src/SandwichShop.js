import * as React from "react";
const SvgSandwichShop = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="sandwich_shop_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 82 70.53"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".sandwich_shop_svg__cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="sandwich_shop_svg__sandwich_shop" data-name="sandwich shop">
      <path
        d="M12.74 19.03h57.52c.68 0 1.24.56 1.24 1.24v8.76h-60v-8.76c0-.68.56-1.24 1.24-1.24ZM11.5 59.03h60v8.8c0 .66-.54 1.2-1.2 1.2H12.7c-.66 0-1.2-.54-1.2-1.2v-8.8z"
        className="sandwich_shop_svg__cls-2"
      />
      <rect
        width={79}
        height={10}
        x={1.5}
        y={29.03}
        className="sandwich_shop_svg__cls-2"
        rx={2.9}
        ry={2.9}
      />
      <ellipse
        cx={32.5}
        cy={6.03}
        className="sandwich_shop_svg__cls-2"
        rx={5}
        ry={4}
        transform="rotate(-45 32.506 6.026)"
      />
      <path d="m41.5 18.03-6-9" className="sandwich_shop_svg__cls-2" />
      <circle
        cx={34}
        cy={4.53}
        r={1}
        style={{
          strokeWidth: 2,
          fill: "none",
          stroke: "#000",
          strokeLinecap: "round",
          strokeMiterlimit: 10,
        }}
      />
      <path
        d="M80.5 41.63v1.88c0 1.71-1.39 3.1-3.1 3.1h-9.37c-.73 0-1.43.39-1.92 1.06l-2.95 4.01c-1.52 2.07-4.05 2.42-5.9.81l-4.38-3.8c-1.55-1.35-3.39-2.07-5.29-2.07H4.6c-1.71 0-3.1-1.39-3.1-3.1v-1.88c0-1.71 1.39-3.1 3.1-3.1h72.8c1.71 0 3.1 1.39 3.1 3.1Z"
        className="sandwich_shop_svg__cls-2"
      />
      <path
        d="M80.5 49.57v6.48a2.97 2.97 0 0 1-2.97 2.97H4.47a2.97 2.97 0 0 1-2.97-2.97v-6.48a2.97 2.97 0 0 1 2.97-2.97h43.12c1.9 0 3.74.72 5.29 2.07l4.38 3.8c1.85 1.62 4.38 1.27 5.9-.81l2.95-4.01c.49-.67 1.19-1.06 1.92-1.06h9.5a2.97 2.97 0 0 1 2.97 2.97Z"
        className="sandwich_shop_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgSandwichShop;
