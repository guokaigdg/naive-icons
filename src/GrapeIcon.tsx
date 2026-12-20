import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GrapeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 16 L24 10 C 24 7 29 6 32 9" stroke="#8B5E3C" strokeWidth={sw(3)} fill="none"/>
<path d="M25 12 C 30 6 37 8 36 13 C 31 15 27 14 25 12 Z" fill="#588157"/>
<circle cx="18" cy="19" r="4.2" fill="#264653"/>
<circle cx="24" cy="17" r="4.2" fill="#264653"/>
<circle cx="30" cy="19" r="4.2" fill="#264653"/>
<circle cx="21" cy="25" r="4.2" fill="#264653"/>
<circle cx="27" cy="25" r="4.2" fill="#264653"/>
<circle cx="24" cy="31" r="4.2" fill="#264653"/>
<path d="M17 17 C 18 15 19 15 20 16" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

GrapeIcon.displayName = 'GrapeIcon';

export default GrapeIcon;
