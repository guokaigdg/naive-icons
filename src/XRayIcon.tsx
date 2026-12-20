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

<rect x="9" y="5" width="30" height="38" rx="3" fill="#264653"/>
<path d="M24 11v26" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 16c-4 0-7 2-8.5 5M24 16c4 0 7 2 8.5 5M24 22.5c-4 0-7 2-8.5 5M24 22.5c4 0 7 2 8.5 5M24 29c-3.5 0-6 1.5-7.5 4M24 29c3.5 0 6 1.5 7.5 4" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

XRayIcon.displayName = 'XRayIcon';

export default XRayIcon;
