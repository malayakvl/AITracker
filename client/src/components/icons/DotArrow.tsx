import React from "react";

export const DotArrow = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="16"
    height="8"
    viewBox="0 0 16 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      opacity="0.5"
      d="M15.3536 4.35355C15.5488 4.15829 15.5488 3.84171 15.3536 3.64645L12.1716 0.464466C11.9763 0.269204 11.6597 0.269204 11.4645 0.464466C11.2692 0.659728 11.2692 0.976311 11.4645 1.17157L14.2929 4L11.4645 6.82843C11.2692 7.02369 11.2692 7.34027 11.4645 7.53553C11.6597 7.7308 11.9763 7.7308 12.1716 7.53553L15.3536 4.35355ZM0.5 4V4.5H2.3125V4V3.5H0.5V4ZM5.9375 4V4.5H9.5625V4V3.5H5.9375V4ZM13.1875 4V4.5H15V4V3.5H13.1875V4Z"
      fill="currentColor"
    />
  </svg>
);
