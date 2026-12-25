import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GolfIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 38Q14 22 36 27Q46 32 37 38Q22 45 8 38Z" fill="#588157"/>
<path d="M20 29V7" fill="none" strokeWidth={sw(4)}/>
<path d="M20 7L37 14L20 20Z" fill="#E76F51"/>
<ellipse cx="20" cy="30" rx="6" ry="3" fill="#2A2A2A" stroke="none"/>
<circle cx="34" cy="19" r="5" fill="#FAEDCD"/>

    </svg>
  );
});

GolfIcon.displayName = 'GolfIcon';

export default GolfIcon;
