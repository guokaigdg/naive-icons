import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TaxiIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 26 L12 26 L16 16 L32 16 L36 26 L42 26 L42 34 L6 34 Z" fill="#E9C46A"/>
<path d="M18 25 L19 19 L29 19 L30 25 Z" fill="#FAEDCD" stroke="none"/>
<rect x="19" y="9" width="10" height="5" rx="2" fill="#264653"/>
<circle cx="15" cy="34" r="4.5" fill="#264653"/>
<circle cx="33" cy="34" r="4.5" fill="#264653"/>
<circle cx="15" cy="34" r="1.5" fill="#FAEDCD" stroke="none"/>
<circle cx="33" cy="34" r="1.5" fill="#FAEDCD" stroke="none"/>
<path d="M8 30 L12 30 M15 30 L19 30 M22 30 L26 30 M29 30 L33 30 M36 30 L40 30" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

TaxiIcon.displayName = 'TaxiIcon';

export default TaxiIcon;
