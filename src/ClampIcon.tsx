import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClampIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="6" width="6" height="36" rx="2" fill="#264653"/>
<rect x="9" y="8" width="23" height="7" rx="2" fill="#264653"/>
<rect x="9" y="29" width="23" height="7" rx="2" fill="#E76F51"/>
<path d="M27 36 V43" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M22 43 H32" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<circle cx="27" cy="36" r="2.5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

ClampIcon.displayName = 'ClampIcon';

export default ClampIcon;
