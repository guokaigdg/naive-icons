import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GlassesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 23L5 18M20 24Q24 19 28 24M41 23L43 18" fill="none" strokeWidth={sw(3.4)}/>
<path d="M6 20Q13 17 21 20L20 27C19 36 6 35 6 25Z" fill="#FAEDCD" strokeWidth={sw(3.1)}/>
<path d="M27 20Q34 17 42 20V25C42 35 29 36 28 27Z" fill="#FAEDCD" strokeWidth={sw(3.1)}/>
<path d="M10 23H14M32 23H36" fill="none" stroke="#2A9D8F" strokeWidth={sw(2.3)}/>

    </svg>
  );
});

GlassesIcon.displayName = 'GlassesIcon';

export default GlassesIcon;
