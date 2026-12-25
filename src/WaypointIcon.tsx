import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WaypointIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 36L24 24L37 12" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<circle cx="11" cy="35" r="5" fill="#2A9D8F"/>
<circle cx="24" cy="24" r="7" fill="#E9C46A"/>
<circle cx="37" cy="14" r="5" fill="#E76F51"/>

    </svg>
  );
});

WaypointIcon.displayName = 'WaypointIcon';

export default WaypointIcon;
