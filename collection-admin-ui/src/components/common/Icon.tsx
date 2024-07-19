import React from 'react';
import {IconProps} from "./common.types";

const Icon = ({
                  icon,
                  fontSize = "wdr-rbbt-text-base lg:wdr-rbbt-text-lg",
                  fontWeight = "wdr-rbbt-font-medium",
                  color = "wdr-rbbt-text-dark",
                  click = () => {
                  },
                  opacity = "",
                  width = "",
                  show = "",
                  extraStyles = "",
                  customClass,
                  cursor = "wdr-rbbt-cursor-pointer",
                  tooltipTitle
              }: IconProps) => {
    return <i
        title={tooltipTitle}
        onClick={click}
        className={`wdr-icon  ${customClass} ${color} wdr wdrf-${icon} ${cursor}   ${fontSize} ${show} ${width}
   ${fontWeight} ${opacity} ${extraStyles} 
    `}/>
};

export default Icon;
