import * as React from "react";
const SvgBurgerJoint = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="burger-joint_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 102.71 73"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".burger-joint_svg__cls-1,.burger-joint_svg__cls-2{stroke-width:3px;fill:none;stroke:#000;stroke-miterlimit:10}.burger-joint_svg__cls-2{stroke-width:2px}"
        }
      </style>
    </defs>
    <g id="burger-joint_svg__burger_joint" data-name="burger-joint">
      <path
        d="M91.5 21.5h-80l1.05-5.23C14.26 7.68 21.8 1.5 30.56 1.5h41.88c8.76 0 16.3 6.18 18.02 14.77l1.05 5.23ZM98.63 31.5H3.2c-.94 0-1.7-.76-1.7-1.7 0-.8.31-1.56.86-2.13l.02-.02c.63-.65.67-1.68.09-2.38L2.24 25c-.48-.57-.74-1.29-.74-2.03 0-.75.7-1.29 1.42-1.11l1.59.4c.65.16 1.32.15 1.96-.04l1.06-.31c.91-.27 1.86-.4 2.81-.4h80.33c1.94 0 3.86.47 5.58 1.36.76.39 1.68.34 2.39-.13l.47-.32c.69-.46 1.63-.14 1.89.65.31.92.24 1.93-.2 2.8l-.32.64-.42.84c-.37.74-.43 1.6-.17 2.39.29.87-.36 1.77-1.28 1.77ZM100.5 47.5v8c0 3.31-2.69 6-6 6h-87c-3.31 0-6-2.69-6-6v-8c0-3.31 2.69-6 6-6h64.3l4.44 8.65c1.36 2.65 5.15 2.65 6.51 0l4.41-8.64h7.34c3.31 0 6 2.69 6 6ZM72.82 71.5H30.18c-5.56 0-10.89-2.21-14.82-6.14L11.5 61.5h80l-3.86 3.86a20.96 20.96 0 0 1-14.82 6.14Z"
        className="burger-joint_svg__cls-1"
      />
      <path
        d="M100.5 36.5c0 2.76-2.24 5-5 5h-8.34l-4.41 8.64c-1.36 2.66-5.15 2.66-6.51 0l-4.44-8.65H6.5c-2.76 0-5-2.24-5-5s2.24-5 5-5h89c2.76 0 5 2.24 5 5Z"
        className="burger-joint_svg__cls-1"
      />
      <ellipse
        cx={31}
        cy={9}
        className="burger-joint_svg__cls-2"
        rx={4}
        ry={1}
        transform="rotate(-72.56 31 9.003)"
      />
      <ellipse
        cx={70.91}
        cy={9.17}
        className="burger-joint_svg__cls-2"
        rx={1}
        ry={4}
        transform="rotate(-17.44 70.93 9.177)"
      />
      <ellipse
        cx={41}
        cy={9}
        className="burger-joint_svg__cls-2"
        rx={4}
        ry={1}
        transform="rotate(-84 41.006 9)"
      />
      <ellipse
        cx={60.91}
        cy={9.16}
        className="burger-joint_svg__cls-2"
        rx={1}
        ry={4}
        transform="rotate(-6 60.845 9.12)"
      />
      <ellipse
        cx={51}
        cy={9}
        className="burger-joint_svg__cls-2"
        rx={1}
        ry={4}
      />
    </g>
  </svg>
);
export default SvgBurgerJoint;
