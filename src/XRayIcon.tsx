import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const XRayIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-9 24 24)">
<rect x="9" y="7" width="30" height="34" rx="3" fill="#264653"/>
<path d="M17 19C10 19 11 11 16 12C18 7 25 11 22 16L26 20L20 23ZM29 28C36 26 38 33 33 34C31 40 24 38 25 32L22 27L28 24Z" fill="#FFFFFF" stroke="none"/>
<circle cx="33" cy="12" r="1.8" fill="#2A9D8F" stroke="none"/>
<circle cx="15" cy="35" r="1.8" fill="#2A9D8F" stroke="none"/>
</g>

    </svg>
  );
});

XRayIcon.displayName = 'XRayIcon';

export default XRayIcon;
