import React from "react";

// Shared wrapper so every icon in src/icons/ renders with the same
// outline style (24x24 viewBox, round caps/joins, currentColor stroke)
// without depending on an external icon package.
export default function IconBase({ size = 16, color = "currentColor", strokeWidth = 2, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  );
}
