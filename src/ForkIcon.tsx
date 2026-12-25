import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ForkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-35 24 24)">
<path d="M14 9V17Q14 24 24 24Q34 24 34 17V9M24 9V28" fill="none" strokeWidth={sw(4)}/>
<rect x="20" y="26" width="8" height="16" rx="4" fill="#8B5E3C"/>
<circle cx="24" cy="32" r="2" fill="#E9C46A" stroke="none"/>
</g>

    </svg>
  );
});

ForkIcon.displayName = 'ForkIcon';

export default ForkIcon;
