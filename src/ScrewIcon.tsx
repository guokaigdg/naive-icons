import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScrewIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(0 2)">
<g transform="rotate(29 24 24)">
<rect x="11" y="7" width="26" height="9" rx="3" fill="#2A9D8F"/>
<path d="M18 17V34L24 41L30 34V17Z" fill="#264653"/>
<path d="M19 24L29 21M19 30L29 27M22 35L28 33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 10V15" fill="none" strokeWidth={sw(3)}/>
</g>
</g>

    </svg>
  );
});

ScrewIcon.displayName = 'ScrewIcon';

export default ScrewIcon;
