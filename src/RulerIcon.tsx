import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RulerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(32 24 24)">
<rect x="14" y="8" width="20" height="32" rx="2" fill="#E9C46A"/>
<path d="M15 14H24M15 20H20M15 27H24M15 34H20" fill="none" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

RulerIcon.displayName = 'RulerIcon';

export default RulerIcon;
