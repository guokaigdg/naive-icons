import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhiskIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(23 24 24)">
<path d="M24 28C3 20 13 6 24 6C36 6 45 21 24 28M24 28Q12 17 24 6Q36 16 24 28" fill="none" strokeWidth={sw(3)}/>
<rect x="19" y="25" width="10" height="17" rx="4" fill="#2A9D8F"/>
</g>

    </svg>
  );
});

WhiskIcon.displayName = 'WhiskIcon';

export default WhiskIcon;
