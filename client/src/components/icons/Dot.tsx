import React from "react";

export const Dot = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="15"
    height="2"
    viewBox="0 0 15 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      opacity="0.5"
      d="M0 1H14.5"
      stroke="currentColor"
      strokeDasharray="4 4"
    />
  </svg>
);
