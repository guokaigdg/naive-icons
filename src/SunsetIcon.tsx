import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SunsetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 12.5 L24 6.8" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.8)}/>
<path d="M11.4 19.6 L7.4 15.6" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.8)}/>
<path d="M36.6 19.6 L40.6 15.6" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.8)}/>
<circle cx="24" cy="29" r="9.5" fill="#E9C46A"/>
<path d="M6 36.5 Q 11 33 16 36.5 T 26 36.5 T 36 36.5 T 42 36.5 L 42 41 L 6 41 Z" fill="#2A9D8F"/>

    </svg>
  );
});

SunsetIcon.displayName = 'SunsetIcon';

export default SunsetIcon;
