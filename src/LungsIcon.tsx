import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LungsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="21" y="7" width="6" height="9" rx="3" fill="#FAEDCD"/>
<path d="M24 15 L19 22 M24 15 L29 22" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<path d="M19 20 C13 20 9 27 9 33 C9 39 14 42 19 40 C22 39 22 34 22 29 V22 Z" fill="#F4A6A4"/>
<path d="M29 20 C35 20 39 27 39 33 C39 39 34 42 29 40 C26 39 26 34 26 29 V22 Z" fill="#F4A6A4"/>

    </svg>
  );
});

LungsIcon.displayName = 'LungsIcon';

export default LungsIcon;
