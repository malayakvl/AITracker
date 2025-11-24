import React from "react";

interface IconCustomProps extends React.SVGProps<SVGSVGElement> {
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  size?: number | string;
  className?: string;
}

const IconCustom: React.FC<IconCustomProps> = ({
  icon: IconComponent,
  size = 24,
  className = "",
  ...props
}) => {
  return (
    <span className={className}>
      <IconComponent
        width={size}
        height={size}
        className={"inline-block"}
        {...props}
      />
    </span>
  );
};

export default IconCustom;
