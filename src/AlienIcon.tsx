import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AlienIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7 C 32.5 7 38 14 38 22.5 C 38 32.5 32 41 24 41 C 16 41 10 32.5 10 22.5 C 10 14 15.5 7 24 7 Z" fill="#588157"/>
<ellipse cx="18.5" cy="21" rx="4.3" ry="5.2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="29.5" cy="21" rx="4.3" ry="5.2" fill="#2A2A2A" stroke="none"/>
<path d="M21 32 H27" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

AlienIcon.displayName = 'AlienIcon';

export default AlienIcon;
