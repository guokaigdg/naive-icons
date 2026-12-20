import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10.19 9.39 L11.24 18.06 L22.68 18.06 Z" fill="#264653"/>
<path d="M37.81 9.39 L25.32 18.06 L36.76 18.06 Z" fill="#264653"/>
<circle cx="24" cy="26.64" r="13.20" fill="#264653"/>
<circle cx="17.84" cy="24.44" r="2.64" fill="#FFFFFF" stroke="none"/>
<circle cx="30.16" cy="24.44" r="2.64" fill="#FFFFFF" stroke="none"/>
<circle cx="17.84" cy="24.44" r="1.14" fill="#2A2A2A" stroke="none"/>
<circle cx="30.16" cy="24.44" r="1.14" fill="#2A2A2A" stroke="none"/>
<path d="M22.06 29.72 L25.94 29.72 L24.00 32.36 Z" fill="#F4A6A4" stroke="none"/>
<ellipse cx="24" cy="35.88" rx="7.92" ry="3.08" fill="#FFFFFF" stroke="none"/>
<path d="M20.48 33.24 Q 24 35.44 27.52 33.24" fill="none"/>
<path d="M15.20 30.16 L9.04 28.84 M15.20 32.80 L9.48 33.68 M32.80 30.16 L38.96 28.84 M32.80 32.80 L38.52 33.68" strokeWidth={sw(1.58)} fill="none"/>

    </svg>
  );
});

CatIcon.displayName = 'CatIcon';

export default CatIcon;
