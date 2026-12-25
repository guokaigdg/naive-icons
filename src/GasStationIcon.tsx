import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GasStationIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M29 22Q34 19 35 26V31Q38 37 41 31V17L36 12" fill="none" strokeWidth={sw(4)}/>
<rect x="9" y="7" width="21" height="33" rx="3" fill="#E9C46A"/>
<rect x="13" y="12" width="13" height="9" rx="2" fill="#264653" stroke="none"/>
<path d="M6 40H33" fill="none" strokeWidth={sw(4)}/>
<circle cx="20" cy="29" r="3" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

GasStationIcon.displayName = 'GasStationIcon';

export default GasStationIcon;
