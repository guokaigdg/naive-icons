import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JellyfishIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 26 C 11 12 37 12 37 26 C 37 30 11 30 11 26 Z" fill="#F4A6A4"/>
<path d="M17 29 C 16 34 19 37 17 42" stroke="#2A9D8F" strokeWidth={sw(3)} fill="none"/>
<path d="M24 30 C 24 35 23 38 24 42" stroke="#2A9D8F" strokeWidth={sw(3)} fill="none"/>
<path d="M31 29 C 32 34 29 37 31 42" stroke="#2A9D8F" strokeWidth={sw(3)} fill="none"/>
<circle cx="19" cy="21" r="1.6" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="21" r="1.6" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

JellyfishIcon.displayName = 'JellyfishIcon';

export default JellyfishIcon;
