import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FountainPenIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(0 -1)">
<g transform="rotate(40 24 24)">
<path d="M12 28L24 6L36 28L30 35H18Z" fill="#E9C46A"/>
<path d="M24 8V25" fill="none" strokeWidth={sw(3)}/>
<circle cx="24" cy="25" r="3" fill="#2A2A2A" stroke="none"/>
<rect x="15" y="34" width="18" height="8" rx="2" fill="#264653"/>
</g>
</g>

    </svg>
  );
});

FountainPenIcon.displayName = 'FountainPenIcon';

export default FountainPenIcon;
