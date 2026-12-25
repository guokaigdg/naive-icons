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

<path d="M18 30L27 31L32 41H12Z" fill="#264653"/>
<path d="M9 10C-1 28 20 43 37 33Q25 17 9 10Z" fill="#2A9D8F"/>
<ellipse cx="23" cy="21.5" rx="18.5" ry="6.7" fill="#FAEDCD" strokeWidth={sw(3)} transform="rotate(39 23 21.5)"/>
<path d="M23 22L34 10" fill="none" strokeWidth={sw(3)}/>
<circle cx="35" cy="10" r="4.5" fill="#E76F51" strokeWidth={sw(3)}/>

    </svg>
  );
});

SatelliteDishIcon.displayName = 'SatelliteDishIcon';

export default SatelliteDishIcon;
