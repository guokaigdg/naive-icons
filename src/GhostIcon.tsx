import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GhostIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 40V22C9 2 39 2 39 22V40L32 35L24 41L16 35Z" fill="#FAEDCD"/>
<ellipse cx="18" cy="22" rx="2" ry="4" fill="#2A2A2A" stroke="none"/>
<ellipse cx="30" cy="22" rx="2" ry="4" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="29" r="3" fill="#264653" stroke="none"/>

    </svg>
  );
});

GhostIcon.displayName = 'GhostIcon';

export default GhostIcon;
