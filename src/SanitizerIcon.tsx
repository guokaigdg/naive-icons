import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SanitizerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="15" y="16" width="18" height="24" rx="4" fill="#2A9D8F"/>
<rect x="21" y="12" width="6" height="5" fill="#264653"/>
<path d="M21 13 H14.5" stroke="#264653" strokeWidth={sw(3.5)} fill="none"/>
<rect x="19" y="22" width="10" height="11" rx="1.5" fill="#FAEDCD"/>
<path d="M24 25 C 26.2 27.6 26.2 28.7 24 30.2 C 21.8 28.7 21.8 27.6 24 25 Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

SanitizerIcon.displayName = 'SanitizerIcon';

export default SanitizerIcon;
