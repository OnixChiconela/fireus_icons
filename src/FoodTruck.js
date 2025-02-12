import * as React from "react";
const SvgFoodTruck = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="food-truck_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 100 58"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".food-truck_svg__cls-2,.food-truck_svg__cls-4,.food-truck_svg__cls-5{stroke:#000;stroke-miterlimit:10}.food-truck_svg__cls-4,.food-truck_svg__cls-5{fill:none}.food-truck_svg__cls-5{stroke-width:2px}.food-truck_svg__cls-4{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="food-truck_svg__food_truck" data-name="food truck">
      <path
        d="M38.34 26.22v24.72H24.18c-.31-2.43-2.37-4.33-4.87-4.33s-4.57 1.89-4.87 4.33H1.5v-8.86a2.87 2.87 0 0 1 2.86-2.88h8.19l13.51-12.98zM38.34 26.22V13.86"
        className="food-truck_svg__cls-4"
      />
      <path
        d="M98.5 1.5v49.44H85.57c-.31-2.43-2.37-4.33-4.87-4.33s-4.57 1.89-4.87 4.33H38.34V13.86H30.7c-2.57 0-4.64-2.09-4.64-4.67V6.17c0-2.58 2.08-4.67 4.64-4.67z"
        className="food-truck_svg__cls-4"
      />
      <path
        d="M35.27 41.05V21.3c0-.52-.11-1.04-.31-1.51s-.57-.85-1-1.12l-1.75-1.11"
        style={{
          stroke: "#000",
          strokeMiterlimit: 10,
          fill: "none",
          strokeLinecap: "round",
          strokeWidth: 2,
        }}
      />
      <path
        d="M50 36.11V20.04M87.45 36.11V20.04M48.77 35.49h40.52v3.71H48.77z"
        className="food-truck_svg__cls-5"
      />
      <path
        d="m48.1 19.86 7.43-6h25.78l7.79 6"
        className="food-truck_svg__cls-4"
      />
      <path
        d="m46.93 19.42 7.64 1.03c1.04.14 2.09.11 3.12-.1l4.05-.8c.42-.08.85-.08 1.26 0l3.53.72c1.24.25 2.52.26 3.77.01l3.72-.74c.42-.08.85-.08 1.26 0l3.9.8c1 .2 2.02.25 3.03.13l8.91-1.06"
        className="food-truck_svg__cls-4"
      />
      <rect
        width={2.46}
        height={4.94}
        x={53.07}
        y={29.93}
        className="food-truck_svg__cls-2"
        rx={1}
        ry={1}
      />
      <rect
        width={2.46}
        height={6.18}
        x={58.59}
        y={29.31}
        className="food-truck_svg__cls-2"
        rx={1}
        ry={1}
      />
      <path
        d="M78.24 26.84h8.59v7.42h-8.59z"
        className="food-truck_svg__cls-5"
      />
      <path
        d="M34.04 29.31v9.89"
        style={{
          stroke: "#000",
          strokeMiterlimit: 10,
          fill: "none",
        }}
      />
      <path
        d="M24.22 51.56c0 2.73-2.2 4.94-4.91 4.94s-4.91-2.21-4.91-4.94c0-.21.01-.42.04-.62.31-2.43 2.37-4.33 4.87-4.33s4.57 1.89 4.87 4.33c.02.2.04.41.04.62ZM85.61 51.56c0 2.73-2.2 4.94-4.91 4.94s-4.91-2.21-4.91-4.94c0-.21.01-.42.04-.62.31-2.43 2.37-4.33 4.87-4.33s4.57 1.89 4.87 4.33c.02.2.04.41.04.62Z"
        className="food-truck_svg__cls-4"
      />
      <path
        d="M17.99 39.09h-.39l9.42-9.44 8.11.05M17.76 39H35.5"
        className="food-truck_svg__cls-5"
      />
    </g>
  </svg>
);
export default SvgFoodTruck;
