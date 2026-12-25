import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GarbageTruckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 12H28V33H13L7 23Z" fill="#588157"/>
<path d="M28 20H36L42 27V34H28Z" fill="#E9C46A"/>
<path d="M18 18L12 25H22L19 17" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="14" cy="36" r="5" fill="#264653"/>
<circle cx="34" cy="36" r="5" fill="#264653"/>
<circle cx="14" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="36" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

GarbageTruckIcon.displayName = 'GarbageTruckIcon';

export default GarbageTruckIcon;
