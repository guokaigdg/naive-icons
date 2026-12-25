import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SatelliteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-30 28 27)">
<rect x="6" y="18" width="36" height="14" rx="1.5" fill="#2A9D8F" strokeWidth={sw(2.8)}/>
<path d="M11 20V30M37 20V30" fill="none" stroke="#FAEDCD" strokeWidth={sw(2)}/>
<rect x="17" y="16" width="14" height="19" rx="3" fill="#E9C46A"/>
<path d="M24 16V11" fill="none" strokeWidth={sw(3)}/>
<path d="M15 9H33Q32 15 24 15Q16 15 15 9Z" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="24" cy="5" r="1.8" fill="#2A2A2A" stroke="none"/>
</g>

    </svg>
  );
});

SatelliteIcon.displayName = 'SatelliteIcon';

export default SatelliteIcon;
