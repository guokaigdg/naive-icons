import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FireTruckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 7H35M12 7V15M21 7V15M30 7V15" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M6 33V18Q6 15 10 15H32Q35 15 37 19L42 25V34H6Z" fill="#E76F51"/>
<rect x="10" y="19" width="13" height="10" rx="2" fill="#FAEDCD" stroke="none"/>
<path d="M29 19H33L38 25H29Z" fill="#FFFFFF" stroke="none"/>
<path d="M13 24H20" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.5)}/>
<circle cx="14" cy="35" r="5.2" fill="#264653"/>
<circle cx="34" cy="35" r="5.2" fill="#264653"/>
<circle cx="14" cy="35" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="35" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

FireTruckIcon.displayName = 'FireTruckIcon';

export default FireTruckIcon;
