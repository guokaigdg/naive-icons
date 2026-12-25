import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MirrorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 24L26 28L18 41Q16 45 11 41Q9 39 11 36Z" fill="#8B5E3C" strokeWidth={sw(3)}/>
<path d="M15 14C23 -2 47 8 38 26C29 43 6 32 15 14Z" fill="#2A9D8F"/>
<ellipse cx="27" cy="20" rx="9" ry="9.5" fill="#FAEDCD" stroke="none"/>
<path d="M20 20L29 15M24 25L33 20" fill="none" stroke="#FFFFFF" strokeWidth={sw(3)}/>

    </svg>
  );
});

MirrorIcon.displayName = 'MirrorIcon';

export default MirrorIcon;
