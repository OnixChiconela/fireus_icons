import * as React from "react";
const SvgPizzaria = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="pizzaria_svg__Layer_2"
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
          ".pizzaria_svg__cls-1,.pizzaria_svg__cls-2{stroke-width:3px;fill:none;stroke:#000;stroke-miterlimit:10}.pizzaria_svg__cls-2{stroke-width:2px}"
        }
      </style>
    </defs>
    <g id="pizzaria_svg__pizzaria">
      <circle cx={41.5} cy={41.5} r={40} className="pizzaria_svg__cls-1" />
      <circle cx={41.5} cy={41.5} r={35} className="pizzaria_svg__cls-1" />
      <path
        d="M41.5 6.5v70M76.5 41.5h-70M16.5 16.5l50 50M66.5 16.5 17 66"
        className="pizzaria_svg__cls-1"
      />
      <circle cx={12.5} cy={36.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={21.5} cy={29.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={28.5} cy={37.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={37.5} cy={25.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={40.5} cy={16.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={28.5} cy={16.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={44.5} cy={34.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={51.5} cy={21.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={45.5} cy={14.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={46.5} cy={28.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={61.5} cy={33.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={50.5} cy={38.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={63.5} cy={22.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={72.5} cy={37.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={59.5} cy={56.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={43.5} cy={62.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={28.5} cy={64.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={38.5} cy={48.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={39.5} cy={54.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={17.5} cy={46.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={29.5} cy={45.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={27.5} cy={52.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={19.5} cy={57.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={12.5} cy={54.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={35.5} cy={70.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={53.5} cy={66.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={48.5} cy={51.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={60.5} cy={66.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={68.5} cy={45.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={52.5} cy={43.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={60.5} cy={50.5} r={0.5} className="pizzaria_svg__cls-2" />
      <circle cx={69.5} cy={58.5} r={0.5} className="pizzaria_svg__cls-2" />
    </g>
  </svg>
);
export default SvgPizzaria;
