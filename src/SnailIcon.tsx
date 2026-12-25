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

<path d="M10 23L7 15M14 23L18 14" fill="none" strokeWidth={sw(3)}/>
<circle cx="7" cy="14" r="2.5" fill="#2A2A2A" stroke="none"/>
<circle cx="18" cy="13" r="2.5" fill="#2A2A2A" stroke="none"/>
<path d="M42 38H16Q5 38 6 27C7 19 18 18 19 27L20 30H33Z" fill="#2A9D8F"/>
<path d="M17 32C12 18 20 7 30 8Q44 9 41 24Q40 30 35 32Z" fill="#E76F51"/>
<path d="M24 28C35 33 41 16 31 15C23 13 21 23 28 23L30 22" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="11" cy="27" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

SnailIcon.displayName = 'SnailIcon';

export default SnailIcon;
