import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnowboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 37 L37 31 C40 30 40 35 37 36 L9 42 C6 43 6 38 9 37 Z" fill="#E76F51"/>
<path d="M22 29 L17 34 M22 29 L29 32" stroke="#FAEDCD" strokeWidth={sw(5)} fill="none"/>
<path d="M19 16 C16 21 18 25 22 29" stroke="#264653" strokeWidth={sw(8)} fill="none"/>
<path d="M18 19 L11 22 M20 20 L28 16" stroke="#264653" strokeWidth={sw(4)} fill="none"/>
<circle cx="19" cy="10" r="4.8" fill="#F4A6A4"/>
<path d="M15 10 H23" stroke="#2A9D8F" strokeWidth={sw(3)} fill="none"/>
<circle cx="28" cy="16" r="2.4" fill="#2A9D8F" stroke="none"/>
<circle cx="17" cy="35" r="2.6" fill="#E76F51" stroke="none"/>
<circle cx="29" cy="33" r="2.6" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

SnowboardIcon.displayName = 'SnowboardIcon';

export default SnowboardIcon;
