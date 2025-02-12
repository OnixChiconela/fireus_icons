module.exports = function template(
    { template },
    opts,
    state // state pode vir como undefined ou ter problemas
  ) {
    if (!state || !state.componentName) {
      // Caso não haja state ou o nome do componente, geramos um fallback simples
      return template.ast`
        import * as React from "react";
        export default function Icon(props) {
          return <svg {...props} />;
        }
      `;
    }
  
    const { componentName, jsx } = state;
  
    return template.ast`
      import * as React from "react";
  
      export interface IconProps extends React.SVGProps<SVGSVGElement> {
        title?: string;
        titleId?: string;
        size?: number;
        color?: string;
      }
  
      const ${componentName} = ({
        title,
        titleId,
        size = 24,
        color = "currentColor",
        ...props
      }: IconProps) => {
        return React.cloneElement(
          ${jsx},
          {
            width: size,
            height: size,
            fill: color,
            ...props
          }
        );
      };
  
      export default ${componentName};
    `;
  };
  