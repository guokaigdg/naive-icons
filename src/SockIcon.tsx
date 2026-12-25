import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SockIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-10 24 24)">
<path d="M13 11H33V26Q33 32 27 35L16 40C6 44 2 31 10 27L15 25Z" fill="#F4A6A4"/>
<path d="M9 30Q13 28 18 35L14 39Q6 41 9 30M31 24V27Q31 31 26 33Q21 24 31 24Z" fill="#E76F51" stroke="none"/>
<rect x="11" y="6" width="23" height="9" rx="3" fill="#E9C46A"/>
</g>

    </svg>
  );
});

SockIcon.displayName = 'SockIcon';

export default SockIcon;
