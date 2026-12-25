import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OxygenTankIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="13" y="12" width="22" height="29" rx="8" fill="#2A9D8F"/>
<rect x="19" y="6" width="10" height="10" rx="2" fill="#264653"/>
<path d="M15 24H33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="24" cy="32" r="6" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

OxygenTankIcon.displayName = 'OxygenTankIcon';

export default OxygenTankIcon;
