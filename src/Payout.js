import * as React from "react";
const SvgPayout = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="payout_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 103.5 72"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".payout_svg__cls-2{stroke:#000;stroke-miterlimit:10;stroke-width:3px;fill:none}"
        }
      </style>
    </defs>
    <g id="payout_svg__payout">
      <path
        d="M68.62 21.5H1.5v46.98c0 1.12 1.06 2.02 2.38 2.02h64.74c1.32 0 2.38-.9 2.38-2.02V23.52c0-1.12-1.06-2.02-2.38-2.02ZM56 48.5c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3Z"
        className="payout_svg__cls-2"
      />
      <circle cx={56} cy={45.5} r={3} className="payout_svg__cls-2" />
      <path d="M41.5 15.89v5.61h-40z" className="payout_svg__cls-2" />
      <circle
        cx={56}
        cy={45.5}
        r={3}
        style={{
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
        }}
      />
      <path
        d="M41.5 1.5v20h22.69c-1.33-1.37-2.12-3.11-2.12-5 0-4.42 4.33-8 9.68-8s9.68 3.58 9.68 8-4.33 8-9.68 8q-.375 0-.75-.03v7.03h31v-30zm52.03 25c-.67 0-1.21-.45-1.21-1s.54-1 1.21-1 1.21.45 1.21 1-.54 1-1.21 1Z"
        className="payout_svg__cls-2"
      />
      <path
        d="M81.43 16.5c0 4.42-4.33 8-9.68 8q-.375 0-.75-.03v-.95c0-1.12-1.06-2.02-2.38-2.02h-4.43c-1.33-1.37-2.12-3.11-2.12-5 0-4.42 4.33-8 9.68-8s9.68 3.58 9.68 8Z"
        className="payout_svg__cls-2"
      />
      <path
        d="M81.43 16.5c0 4.42-4.33 8-9.68 8q-.375 0-.75-.03v-.95c0-1.12-1.06-2.02-2.38-2.02h-4.43c-1.33-1.37-2.12-3.11-2.12-5 0-4.42 4.33-8 9.68-8s9.68 3.58 9.68 8Z"
        className="payout_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgPayout;
