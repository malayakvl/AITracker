import React from "react";

export const CopyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="8"
      y="3"
      width="11"
      height="14"
      rx="2"
      stroke="#2E3A48"
      strokeWidth="1.5"
    />
    <path
      d="M4 7V19C4 20.1046 4.89543 21 6 21H15"
      stroke="#2E3A48"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
