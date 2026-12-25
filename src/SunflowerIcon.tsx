import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SunflowerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
<g transform="rotate(45 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(90 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(135 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(180 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(225 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(270 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<g transform="rotate(315 24 24)">
<ellipse cx="24" cy="12" rx="5" ry="7" fill="#E9C46A"/>
</g>
<circle cx="24" cy="24" r="9" fill="#8B5E3C"/>

    </svg>
  );
});

SunflowerIcon.displayName = 'SunflowerIcon';

export default SunflowerIcon;
