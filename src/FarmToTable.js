import * as React from "react";
const SvgFarmToTable = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="farm-to-table_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 84.8 84.24"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".farm-to-table_svg__cls-1,.farm-to-table_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.farm-to-table_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="farm-to-table_svg__farm_to_table" data-name="farm to table">
      <path
        d="M15.61 42.74 44.8 61.5M44.61 41.74l-14.56 9.59-14.9 9.94M14.8 61.5l22.03 21.02M24.8 61.5l22.03 21.02M34.8 61.5l22.03 21.02M44.8 71.5h40M4.8 61.5l21.03 21.02M84.8 61.5h-10M74.8 11.29V61.5h-19V11c0-5.71 5.03-10.24 10.9-9.4 4.72.67 8.1 4.93 8.1 9.69ZM17.33 83.02 1.8 68.5M1.8 60.24v24"
        className="farm-to-table_svg__cls-1"
      />
      <path
        d="m4.8 36 .05 25.5h9.95l.35-.23V44.64c0-1.73 1.41-3.14 3.14-3.14h23.37c1.73 0 3.14 1.41 3.14 3.14V61.5h10.95m.05-25-26-15L1.5 37.67m28.07-4.8c-1.71 0-3.09-1.33-3.09-2.97s1.38-2.97 3.09-2.97 3.08 1.33 3.08 2.97-1.38 2.97-3.08 2.97Z"
        className="farm-to-table_svg__cls-2"
      />
      <path d="M14.8 61.5h30" className="farm-to-table_svg__cls-1" />
      <path d="M4.8 36.5v-9" className="farm-to-table_svg__cls-2" />
      <path d="M1.61 82.74h83" className="farm-to-table_svg__cls-1" />
    </g>
  </svg>
);
export default SvgFarmToTable;
