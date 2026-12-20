import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BulldozerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="32" width="28" height="9" rx="4.5" fill="#264653"/>
<circle cx="14" cy="36.5" r="1.8" fill="#FAEDCD" stroke="none"/>
<circle cx="22" cy="36.5" r="1.8" fill="#FAEDCD" stroke="none"/>
<circle cx="30" cy="36.5" r="1.8" fill="#FAEDCD" stroke="none"/>
<rect x="12" y="20" width="17" height="12" rx="2" fill="#E76F51"/>
<rect x="22" y="11" width="9" height="9" rx="2" fill="#FAEDCD"/>
<rect x="24" y="13" width="5" height="4.5" fill="#264653" stroke="none"/>
<path d="M29 28 L34 29.5" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M34 22 C 31.5 28 31.5 34 34 40 L41 40 L41 22 Z" fill="#E9C46A"/>

    </svg>
  );
});

BulldozerIcon.displayName = 'BulldozerIcon';

export default BulldozerIcon;
