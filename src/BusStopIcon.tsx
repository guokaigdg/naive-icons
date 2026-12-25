import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BusStopIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M36 13V40M31 40H41" fill="none" strokeWidth={sw(3.5)}/>
<circle cx="36" cy="12" r="6" fill="#E76F51"/>
<path d="M6 35V19Q6 14 11 14H23Q28 14 28 19V35Z" fill="#E9C46A"/>
<rect x="10" y="18" width="14" height="8" rx="2" fill="#264653" stroke="none"/>
<path d="M10 36V39M24 36V39" fill="none" strokeWidth={sw(4)}/>
<circle cx="12" cy="31" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="22" cy="31" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BusStopIcon.displayName = 'BusStopIcon';

export default BusStopIcon;
