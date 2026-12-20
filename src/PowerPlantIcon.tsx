import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PowerPlantIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="5" y="27" width="15" height="13" rx="1.5" fill="#264653"/>
<rect x="8" y="30" width="4" height="3" fill="#FAEDCD" stroke="none"/>
<rect x="14" y="30" width="4" height="3" fill="#FAEDCD" stroke="none"/>
<rect x="8" y="36" width="4" height="3" fill="#FAEDCD" stroke="none"/>
<path d="M21 41 C 20 34 22 28 25 24 H29 C 32 28 34 34 33 41 Z" fill="#FAEDCD"/>
<path d="M30 41 C 29 34 31 28 34 24 H38 C 41 28 43 34 42 41 Z" fill="#FAEDCD"/>
<circle cx="26.5" cy="20" r="2.6" fill="#FAEDCD" strokeWidth={sw(2.4)}/>
<circle cx="34" cy="18" r="2.4" fill="#FAEDCD" strokeWidth={sw(2.4)}/>

    </svg>
  );
});

PowerPlantIcon.displayName = 'PowerPlantIcon';

export default PowerPlantIcon;
