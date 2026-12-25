import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirplaneIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-18 24 24)">
<path d="M17 19L14 9H20L31 20Z" fill="#2A9D8F"/>
<path d="M8 12H13L16 18H33Q40 18 42 26Q41 30 34 30H16Q10 30 9 25Z" fill="#FAEDCD"/>
<path d="M20 27L13 38H20L31 27Z" fill="#2A9D8F"/>
<circle cx="18" cy="22.4" r="1.5" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="22.4" r="1.5" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="22.4" r="1.5" fill="#2A2A2A" stroke="none"/>
</g>

    </svg>
  );
});

AirplaneIcon.displayName = 'AirplaneIcon';

export default AirplaneIcon;
