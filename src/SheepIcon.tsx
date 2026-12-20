import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SheepIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 30 C 7 24 11 19 16 19 C 16 12 22 10 25 14 C 30 10 38 13 37 20 C 41 21 42 27 39 32 L12 32 Z" fill="#FAEDCD"/>
<ellipse cx="36" cy="25" rx="6" ry="7.5" fill="#264653"/>
<circle cx="34" cy="24" r="1.3" fill="#FFFFFF" stroke="none"/>
<circle cx="38" cy="24" r="1.3" fill="#FFFFFF" stroke="none"/>
<path d="M17 34 L17 40 M27 34 L27 40" stroke="#264653" strokeWidth={sw(4)} fill="none"/>

    </svg>
  );
});

SheepIcon.displayName = 'SheepIcon';

export default SheepIcon;
