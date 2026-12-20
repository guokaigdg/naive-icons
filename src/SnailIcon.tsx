import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnailIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 38 L 42 38 C 42 33 39 31 35 31 L 18 31 C 11 31 6 33 6 38 Z" fill="#588157"/>
<circle cx="13" cy="27" r="5" fill="#588157"/>
<path d="M10.5 23 L 8 14" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)}/>
<path d="M15.5 23 L 18 14" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)}/>
<circle cx="8" cy="12.5" r="1.8" fill="#2A2A2A"/>
<circle cx="18" cy="12.5" r="1.8" fill="#2A2A2A"/>
<circle cx="31" cy="22" r="10" fill="#E76F51"/>
<circle cx="31" cy="22" r="2" fill="#2A2A2A"/>
<path d="M31 16 A 6 6 0 1 1 25 22" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)} fill="none"/>
<path d="M10 29 Q 12 31 14 29.5" stroke={props.color ?? '#2A2A2A'} fill="none" strokeWidth={sw(1.5)}/>

    </svg>
  );
});

SnailIcon.displayName = 'SnailIcon';

export default SnailIcon;
