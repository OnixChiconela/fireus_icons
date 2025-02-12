import * as React from "react";
const SvgThai = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="thai_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83.1 80.89"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".thai_svg__cls-2,.thai_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.thai_svg__cls-2{stroke-width:3px}.thai_svg__cls-3{stroke-width:2px}"
        }
      </style>
    </defs>
    <g id="thai_svg__thai">
      <path
        d="m81.08 40.39-9 30h-60l-10-30zM70.08 79.39h-56l-1-9h58zM49.77 22.07v-.18l.11-1.6 11.58 1.8.99.15c2.56.4 4.89 1.31 6.9 2.58 2.66 1.7 4.75 4.05 6.01 6.75 1.14 2.46 1.59 5.2 1.16 8l-.13.82M49.88 20.29l-6.4-.99c-1.84-.29-3.12-1.86-2.86-3.52l.03-.16c.15-.94.65-1.8 1.41-2.36 1.92-1.41 7.49 1.41 12.03 2.71 2.2.63 4.54.53 6.68-.25 1.6-.59 3.29-1.32 3.74-1.7"
        className="thai_svg__cls-2"
      />
      <path
        d="m60.102 30.867-2.796-.434a8.89 8.89 0 0 1-7.422-10.148l11.581 1.797-1.363 8.785ZM70.08 40.39h-18a9 9 0 0 1 9-9 8.95 8.95 0 0 1 6.68 2.98 8.92 8.92 0 0 1 2.32 6.02Z"
        className="thai_svg__cls-2"
      />
      <path
        d="m60.1 30.87 3.9.61c1.35.21 2.49.95 3.23 1.98.21.28.39.59.53.91M69.35 24.82s.29 2.59.01 4.34c-.35 2.24-2.11 4.32-2.11 4.32M75.36 31.57s-1.3 3.27-2.56 4.42c-2.02 1.85-4.38 2.11-4.81 2"
        className="thai_svg__cls-2"
      />
      <circle cx={56.8} cy={23.16} r={0.44} className="thai_svg__cls-2" />
      <path
        d="M64.07 39.08c.24.66 1.33 1.07 2.23 1.31M67.6 40.64s-.02 0-.05-.01"
        className="thai_svg__cls-3"
      />
      <path
        d="M46.08 40.39H23.13l-7.76-7.69c3.1-3.22 8.08-5.31 13.71-5.31 9.39 0 17 5.82 17 13Z"
        className="thai_svg__cls-2"
      />
      <path
        d="M41.08 40.39H23.14l-4.49-4.45c2.06-2.72 5.96-4.55 10.43-4.55 6.63 0 12 4.03 12 9ZM23.14 40.39H8.28c-1.77-2.2-2.66-4.84-2.63-7.41.01-1.57.35-3.12 1.05-4.53.46-.92 1.06-1.77 1.82-2.54l6.85 6.79 3.28 3.24 2.86 2.84z"
        className="thai_svg__cls-2"
      />
      <path
        d="M37.08 40.39H23.14l-1.63-1.61c1.06-1.97 4.05-3.39 7.57-3.39 4.42 0 8 2.24 8 5Z"
        className="thai_svg__cls-2"
      />
      <circle cx={49.08} cy={35.39} r={4} className="thai_svg__cls-2" />
      <path
        d="m24.45 27.23-4.59 1.99L7.95 6.4c-.58-1.11-.1-2.49 1.06-2.99L13 1.68c1.15-.5 2.49.08 2.91 1.27l8.54 24.29Z"
        className="thai_svg__cls-2"
      />
      <circle
        cx={12.8}
        cy={6.67}
        r={1}
        style={{
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
        }}
      />
    </g>
  </svg>
);
export default SvgThai;
