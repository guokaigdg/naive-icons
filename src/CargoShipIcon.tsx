import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CargoShipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 27V13H20V27Z" fill="#FAEDCD"/>
<rect x="20" y="18" width="10" height="10" rx="1" fill="#E76F51"/>
<rect x="30" y="12" width="8" height="16" rx="1" fill="#2A9D8F"/>
<path d="M6 27H42L35 37H13Z" fill="#264653"/>
<path d="M8 41Q15 36 23 41Q30 37 40 41" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<circle cx="15" cy="19" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

CargoShipIcon.displayName = 'CargoShipIcon';

export default CargoShipIcon;
