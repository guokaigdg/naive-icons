import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="18" y="6" width="10" height="11" rx="1" fill="#E76F51" strokeWidth={sw(3)}/>
<path d="M10 28V14H33L38 28Z" fill="#FAEDCD"/>
<path d="M6 26L42 23L36 37Q23 41 11 37Z" fill="#264653"/>
<rect x="14" y="18" width="5" height="4" rx="1" fill="#2A9D8F" stroke="none"/>
<rect x="22" y="18" width="5" height="4" rx="1" fill="#2A9D8F" stroke="none"/>
<circle cx="33" cy="30" r="2.4" fill="#E9C46A" stroke="none"/>
<path d="M7 41Q13 38 18 41Q24 44 30 41Q36 38 41 41" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

ShipIcon.displayName = 'ShipIcon';

export default ShipIcon;
