import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WinkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="16" fill="#E9C46A"/>
<circle cx="18" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M27 20 Q 30 17 33 20" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M16 28 Q 24 36 32 28" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<circle cx="13.5" cy="26" r="2.2" fill="#F4A6A4" stroke="none"/>
<circle cx="34.5" cy="26" r="2.2" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

WinkIcon.displayName = 'WinkIcon';

export default WinkIcon;
