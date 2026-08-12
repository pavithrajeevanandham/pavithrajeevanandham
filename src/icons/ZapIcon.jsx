import React from "react";
import IconBase from "./IconBase";

export default function ZapIcon(props) {
  return (
    <IconBase {...props} fill={props.color || "currentColor"}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </IconBase>
  );
}
