import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RouteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 36H32C42 36 42 24 32 24H16C6 24 6 12 16 12H35" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<circle cx="11" cy="36" r="6" fill="#2A9D8F"/>
<circle cx="35" cy="12" r="6" fill="#E76F51"/>

    </svg>
  );
});

RouteIcon.displayName = 'RouteIcon';

export default RouteIcon;
