import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BarberIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="15" y="12" width="18" height="25" rx="2" fill="#FAEDCD"/>
<path d="M17 30L31 17V25L20 35H17Z" fill="#264653" stroke="none"/>
<path d="M17 18L23 13H31L17 26Z" fill="#E76F51" stroke="none"/>
<rect x="12" y="7" width="23" height="8" rx="4" fill="#2A9D8F"/>
<rect x="12" y="33" width="23" height="8" rx="4" fill="#2A9D8F"/>

    </svg>
  );
});

BarberIcon.displayName = 'BarberIcon';

export default BarberIcon;
