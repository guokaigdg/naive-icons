import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DiceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-8 24 24)">
<rect x="7" y="7" width="34" height="34" rx="8" fill="#FAEDCD"/>
<circle cx="16" cy="16" r="4" fill="#E76F51" stroke="none"/>
<circle cx="32" cy="32" r="4" fill="#E76F51" stroke="none"/>
<circle cx="16" cy="32" r="4" fill="#264653" stroke="none"/>
<circle cx="32" cy="16" r="4" fill="#264653" stroke="none"/>
<circle cx="24" cy="24" r="3" fill="#2A2A2A" stroke="none"/>
</g>

    </svg>
  );
});

DiceIcon.displayName = 'DiceIcon';

export default DiceIcon;
