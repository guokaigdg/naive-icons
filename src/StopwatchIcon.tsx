import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StopwatchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="20" y="7" width="8" height="6" rx="2" fill="#264653"/>
<path d="M32 17 L36 14" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<circle cx="24" cy="27" r="12" fill="#2A9D8F"/>
<path d="M24 19 L24 27 L30 31" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

StopwatchIcon.displayName = 'StopwatchIcon';

export default StopwatchIcon;
