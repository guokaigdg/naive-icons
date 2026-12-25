import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ParkingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="6" width="35" height="35" rx="10" fill="#264653"/>
<path d="M17 34V14H26C36 14 36 26 26 26H17" fill="none" stroke="#FAEDCD" strokeWidth={sw(5)}/>
<circle cx="31" cy="34" r="3" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

ParkingIcon.displayName = 'ParkingIcon';

export default ParkingIcon;
