import React from "react";
import IconBase from "./IconBase";

export default function ArrowUpRightIcon(props) {
  return (
    <IconBase {...props}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </IconBase>
  );
}
