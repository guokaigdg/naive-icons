import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WrenchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(42 24 24)">
<path d="M15 10L21 17L26 15L27 6C36 10 35 20 28 24L31 39C32 49 15 49 17 39L20 24Q10 18 15 10Z" fill="#FAEDCD"/>
<circle cx="24" cy="40" r="4" fill="#2A9D8F" stroke="none"/>
<path d="M24 24V31" fill="none" stroke="#264653" strokeWidth={sw(2.8)}/>
</g>

    </svg>
  );
});

WrenchIcon.displayName = 'WrenchIcon';

export default WrenchIcon;
