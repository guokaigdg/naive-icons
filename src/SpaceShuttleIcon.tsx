import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpaceShuttleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 5.5 C 26.5 9 27.5 13.5 27.5 19 V36 H20.5 V19 C 20.5 13.5 21.5 9 24 5.5 Z" fill="#FFFFFF"/>
<path d="M21.5 11 C 22.3 7.5 23.2 5.8 24 5.5 C 24.8 5.8 25.7 7.5 26.5 11 Z" fill="#2A2A2A"/>
<path d="M20.5 25 L10 37 L20.5 35 Z" fill="#E76F51"/>
<path d="M27.5 25 L38 37 L27.5 35 Z" fill="#E76F51"/>
<path d="M24 21 V32" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.2)} fill="none"/>
<circle cx="24" cy="18" r="1.6" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

SpaceShuttleIcon.displayName = 'SpaceShuttleIcon';

export default SpaceShuttleIcon;
