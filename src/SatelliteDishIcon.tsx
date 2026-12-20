import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SatelliteDishIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 14 C11 8 19 9 27 15 C35 21 39 30 35 35 C30 40 20 35 14 29 C9 24 6 18 8 14 Z" fill="#2A9D8F"/>
<path d="M13 14 C19 15 29 24 33 32" stroke="#FAEDCD" strokeWidth={sw(2.6)} fill="none"/>
<path d="M22 27 L33 12" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<rect x="30" y="7" width="7" height="8" rx="3.5" fill="#E76F51"/>
<path d="M20 36 L18 41 M12 42 H32" stroke="#264653" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

SatelliteDishIcon.displayName = 'SatelliteDishIcon';

export default SatelliteDishIcon;
