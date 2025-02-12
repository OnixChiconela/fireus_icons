import * as React from "react";
const SvgOwnParking = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="own-parking_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 88.97 83"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".own-parking_svg__cls-1,.own-parking_svg__cls-2{stroke:#000;stroke-miterlimit:10;stroke-width:3px}.own-parking_svg__cls-2{fill:none}"
        }
      </style>
    </defs>
    <g id="own-parking_svg__own-parking">
      <path
        d="M7.47 51.5h50v18.18c0 1-.82 1.82-1.82 1.82H9.29c-1 0-1.82-.82-1.82-1.82V51.5ZM54.78 51.5H10.01c-.74 0-1.26-.74-1-1.44l6.21-16.86c.15-.42.56-.7 1-.7H46.8c.41 0 .79.24.97.61l7.99 16.86c.34.71-.18 1.53-.97 1.53ZM7.47 71.5h10v6.66c0 1.84-1.5 3.34-3.34 3.34h-3.32c-1.84 0-3.34-1.5-3.34-3.34V71.5ZM47.47 71.5h10v6.66c0 1.84-1.5 3.34-3.34 3.34h-3.32c-1.84 0-3.34-1.5-3.34-3.34V71.5Z"
        className="own-parking_svg__cls-2"
      />
      <ellipse
        cx={60.47}
        cy={47.77}
        className="own-parking_svg__cls-1"
        rx={2.99}
        ry={1.74}
        transform="rotate(-7.58 60.511 47.826)"
      />
      <ellipse
        cx={4.47}
        cy={47.77}
        className="own-parking_svg__cls-1"
        rx={1.74}
        ry={2.99}
        transform="rotate(-82.42 4.471 47.769)"
      />
      <path
        d="M12.47 57.5h5v2h-5zM47.47 57.5h5v2h-5zM24.47 57.5h16v2h-16z"
        className="own-parking_svg__cls-1"
      />
      <circle cx={14.47} cy={66.5} r={1} className="own-parking_svg__cls-1" />
      <circle cx={50.47} cy={66.5} r={1} className="own-parking_svg__cls-1" />
      <circle cx={22.47} cy={31.5} r={1} className="own-parking_svg__cls-2" />
      <circle cx={32.47} cy={31.5} r={1} className="own-parking_svg__cls-2" />
      <circle cx={42.47} cy={31.5} r={1} className="own-parking_svg__cls-2" />
      <path
        d="M77.47 81.5v-60"
        style={{
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
          fill: "none",
          strokeLinecap: "round",
        }}
      />
      <circle cx={77.47} cy={11.5} r={10} className="own-parking_svg__cls-2" />
      <text
        style={{
          fontFamily: "MontserratRoman-Black,Montserrat",
          fontSize: 12,
          fontVariationSettings: "&quot",
          fontWeight: 800,
        }}
        transform="translate(73.49 15.96)"
      >
        <tspan x={0} y={0}>
          {"P"}
        </tspan>
      </text>
    </g>
  </svg>
);
export default SvgOwnParking;
