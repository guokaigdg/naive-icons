import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JumpRopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 16 C13 34 35 34 38 16" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)} fill="none"/>
<rect x="7" y="5" width="6" height="11" rx="3" fill="#E76F51"/>
<rect x="35" y="5" width="6" height="11" rx="3" fill="#E76F51"/>
<path d="M8 9 L12 9 M8 13 L12 13" stroke="#FAEDCD" strokeWidth={sw(1.5)} fill="none"/>
<path d="M36 9 L40 9 M36 13 L40 13" stroke="#FAEDCD" strokeWidth={sw(1.5)} fill="none"/>

    </svg>
  );
});

JumpRopeIcon.displayName = 'JumpRopeIcon';

export default JumpRopeIcon;
