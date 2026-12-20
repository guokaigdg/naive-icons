import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WateringCanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 21 C10 19 12 18 14 18 H30 C33 18 35 20 35 23 V35 C35 38 33 40 30 40 H14 C11 40 10 38 10 35 Z" fill="#2A9D8F"/>
<path d="M13 18 C12 10 32 10 31 18" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<path d="M33 31 C37 30 39 26 40 22 L43 21 C42 28 39 34 34 36 Z" fill="#2A9D8F"/>
<ellipse cx="41" cy="20" rx="3.5" ry="2.5" fill="#264653" stroke="none"/>
<circle cx="40" cy="20" r="1" fill="#FAEDCD" stroke="none"/>
<circle cx="42" cy="20" r="1" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

WateringCanIcon.displayName = 'WateringCanIcon';

export default WateringCanIcon;
