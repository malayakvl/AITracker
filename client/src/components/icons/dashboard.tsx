import React from "react";

export const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M4 12V4H10V12H4Z" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M14 12V20H20V12H14Z" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M4 20V16H10V20H4Z" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M14 4V8H20V4H14Z" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
