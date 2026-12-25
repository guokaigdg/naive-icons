import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpoonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(29 24 24)">
<path d="M24 21V41" fill="none" strokeWidth={sw(6)}/>
<ellipse cx="24" cy="16" rx="9" ry="9" fill="#E9C46A"/>
<path d="M18 16L20 13" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

SpoonIcon.displayName = 'SpoonIcon';

export default SpoonIcon;
