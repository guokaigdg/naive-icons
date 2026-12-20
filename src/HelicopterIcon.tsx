import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelicopterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 25 C7 18 13 14 21 14 C29 14 34 18 34 23 L42 21 L42 26 L33 29 C31 33 26 34 20 34 C12 34 7 31 7 25 Z" fill="#2A9D8F"/>
<ellipse cx="17" cy="22" rx="6" ry="5" fill="#FAEDCD" stroke="none"/>
<path d="M6 9 H42" stroke="#264653" strokeWidth={sw(3.5)} fill="none"/>
<path d="M21 9 V14" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<path d="M40 17 V28" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<path d="M11 33 L9 39 H32 L30 33" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

HelicopterIcon.displayName = 'HelicopterIcon';

export default HelicopterIcon;
