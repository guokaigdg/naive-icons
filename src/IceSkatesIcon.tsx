import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IceSkatesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 9 H23 V22 C 30 22 34 26 34 31 V35 H13 Z" fill="#264653"/>
<path d="M16 13 H20 M16 17 H20" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>
<path d="M7 40 H35" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M7 40 C 6 38 7 36.5 9 36.5" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M15 35 V40 M30 35 V40" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

IceSkatesIcon.displayName = 'IceSkatesIcon';

export default IceSkatesIcon;
