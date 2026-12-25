import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AlertTriangleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M20 9Q24 3 28 10L42 34Q45 41 38 41H10Q3 41 6 34Z" fill="#E9C46A"/>
<path d="M24 19V26" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="33" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

AlertTriangleIcon.displayName = 'AlertTriangleIcon';

export default AlertTriangleIcon;
