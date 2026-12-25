import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PickupTruckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 23H21V14H32L41 24V35H6Z" fill="#2A9D8F"/>
<path d="M24 17H31L36 23H24Z" fill="#FAEDCD" stroke="none"/>
<path d="M21 23V34" fill="none" strokeWidth={sw(3)}/>
<circle cx="14" cy="36" r="5" fill="#264653"/>
<circle cx="34" cy="36" r="5" fill="#264653"/>
<circle cx="14" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="36" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

PickupTruckIcon.displayName = 'PickupTruckIcon';

export default PickupTruckIcon;
