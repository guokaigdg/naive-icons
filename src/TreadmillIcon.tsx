import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TreadmillIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 24V12H35V24M8 15L13 12M35 12L40 15" fill="none" strokeWidth={sw(4)}/>
<rect x="15" y="6" width="18" height="11" rx="3" fill="#2A9D8F"/>
<path d="M13 23H35L42 40H6Z" fill="#264653"/>
<path d="M16 27L13 36M32 27L35 36" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M21 11H26" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

TreadmillIcon.displayName = 'TreadmillIcon';

export default TreadmillIcon;
