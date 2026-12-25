import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChargingStationIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="8" width="25" height="32" rx="3" fill="#2A9D8F"/>
<path d="M32 25Q36 24 36 30Q42 38 41 26L40 16L36 13M6 40H36" fill="none" strokeWidth={sw(4)}/>
<path d="M21 13L13 26H20L17 34L28 21H22Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

ChargingStationIcon.displayName = 'ChargingStationIcon';

export default ChargingStationIcon;
