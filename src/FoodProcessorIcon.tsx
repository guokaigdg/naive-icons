import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FoodProcessorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const labelled = Boolean(props.title || props['aria-label'] || props['aria-labelledby'] || props.role);
  const sw = scaledStroke(props.strokeWidth);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={props.title ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      {...normalizeIconProps(props)}
    >
      {props.title ? <title>{props.title}</title> : null}

<path d="M7 40V11Q7 7 11 7H21V35H37Q41 35 41 40Z" fill="#E76F51"/>
<path d="M17 20H42L39 31Q38 35 32 35H25Q19 35 17 20Z" fill="#FAEDCD"/>
<rect x="15" y="14" width="27" height="7" rx="2" fill="#264653"/>
<rect x="24" y="7" width="10" height="7" rx="2" fill="#2A9D8F"/>
<path d="M30 22V29L25 27M30 29L34 28" fill="none" strokeWidth={sw(2.5)}/>
<circle cx="14" cy="14" r="2.7" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

FoodProcessorIcon.displayName = 'FoodProcessorIcon';

export default FoodProcessorIcon;
