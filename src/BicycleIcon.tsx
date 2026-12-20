import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BicycleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="33" r="8" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)}/>
<circle cx="35" cy="33" r="8" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)}/>
<path d="M13 33 L 20 21 L 31 21" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M20 21 L 26 33 L 13 33" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M26 33 L 35 33 L 31 21" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M31 21 L 33 14 L 38 14" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M20 21 L 19 15 L 24 15" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<circle cx="26" cy="33" r="2.5" fill="#E76F51" stroke="none"/>
<circle cx="13" cy="33" r="2" fill="#2A9D8F" stroke="none"/>
<circle cx="35" cy="33" r="2" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

BicycleIcon.displayName = 'BicycleIcon';

export default BicycleIcon;
