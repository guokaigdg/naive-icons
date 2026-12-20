import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeadsetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 27 V21 C 9 12.7 15.7 6 24 6 C 32.3 6 39 12.7 39 21 V27" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<rect x="5" y="24" width="9" height="15" rx="4.5" fill="#2A9D8F"/>
<rect x="34" y="24" width="9" height="15" rx="4.5" fill="#2A9D8F"/>
<path d="M39 34 C 39 39 35 41 30.5 41" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<circle cx="29" cy="41" r="2.6" fill="#E76F51" stroke="none"/>
<path d="M9.5 29 V34" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

HeadsetIcon.displayName = 'HeadsetIcon';

export default HeadsetIcon;
