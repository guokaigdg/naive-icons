import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HolePunchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 29H39Q42 29 42 33V37H6Z" fill="#264653"/>
<path d="M6 26L34 22L39 27L6 36Z" fill="#FAEDCD" strokeWidth={sw(2.7)}/>
<path d="M15 20V26M26 18V24" fill="none" strokeWidth={sw(2.6)}/>
<circle cx="11" cy="30" r="1.6" fill="#2A2A2A" stroke="none"/>
<circle cx="22" cy="27" r="1.6" fill="#2A2A2A" stroke="none"/>
<path d="M7 22Q5 16 12 14L32 9Q40 7 40 17V29L34 26L33 17Z" fill="#E76F51"/>
<circle cx="34" cy="13.5" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

HolePunchIcon.displayName = 'HolePunchIcon';

export default HolePunchIcon;
