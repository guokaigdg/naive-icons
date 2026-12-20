import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CactusIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="20.11" y="12.33" width="7.78" height="29.17" rx="3.89" fill="#588157"/>
<path d="M20.11 25.95 L 15.25 25.95 C 10.39 25.95 9.41 16.22 14.28 16.22 C 16.22 16.22 16.22 18.16 16.22 20.11 L 16.22 22.05 L 20.11 22.05 Z" fill="#588157"/>
<path d="M27.89 31.78 L 32.75 31.78 C 37.61 31.78 38.59 22.05 33.73 22.05 C 31.78 22.05 31.78 24 31.78 25.95 L 31.78 27.89 L 27.89 27.89 Z" fill="#588157"/>
<circle cx="24" cy="9.41" r="1.94" fill="#E9C46A" stroke="none"/>
<circle cx="21.08" cy="10.39" r="2.43" fill="#F4A6A4" stroke="none"/>
<circle cx="26.92" cy="10.39" r="2.43" fill="#F4A6A4" stroke="none"/>
<circle cx="24" cy="12.82" r="2.43" fill="#F4A6A4" stroke="none"/>
<circle cx="23.03" cy="20.11" r="1.26" fill="#2A2A2A"/>
<circle cx="25.95" cy="20.11" r="1.26" fill="#2A2A2A"/>
<path d="M23.03 23.03 Q 24.49 24.49 25.95 23.03" stroke={props.color ?? '#2A2A2A'} fill="none" strokeWidth={sw(1.5)}/>
<path d="M14.28 43.45 L33.73 43.45" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

CactusIcon.displayName = 'CactusIcon';

export default CactusIcon;
