import * as React from "react";
const SvgCarbonMonoxideAlarm = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="carbon-monoxide-alarm_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 83"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".carbon-monoxide-alarm_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g
      id="carbon-monoxide-alarm_svg__carbon_monoxide_alarm"
      data-name="carbon-monoxide-alarm"
    >
      <circle
        cx={41.5}
        cy={41.5}
        r={4}
        className="carbon-monoxide-alarm_svg__cls-1"
      />
      <path
        d="M53.43 27.92c-6.65-5.7-16.48-5.76-23.2-.17M55.25 29.77c5.61 6.72 5.54 16.55-.15 23.2M28.23 52.78c-5.61-6.72-5.54-16.55.15-23.2M30.05 54.63c6.65 5.7 16.48 5.76 23.2.17"
        className="carbon-monoxide-alarm_svg__cls-1"
      />
      <circle
        cx={22}
        cy={61}
        r={0.5}
        className="carbon-monoxide-alarm_svg__cls-1"
      />
      <rect
        width={80}
        height={80}
        x={1.5}
        y={1.5}
        className="carbon-monoxide-alarm_svg__cls-1"
        rx={12.06}
        ry={12.06}
      />
    </g>
  </svg>
);
export default SvgCarbonMonoxideAlarm;
