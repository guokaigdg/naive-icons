import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SawIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 26 L32 18 L34 18 L34 32 L8 30 Z" fill="#FAEDCD"/>
<rect x="34" y="16" width="8" height="18" rx="3" fill="#8B5E3C" stroke="none"/>
<path d="M10 30 L14 26 L18 30 L22 26 L26 29 L30 26" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

SawIcon.displayName = 'SawIcon';

export default SawIcon;
