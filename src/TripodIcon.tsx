import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TripodIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 19L11 40M24 20L37 40M24 21V41" fill="none" strokeWidth={sw(4)}/>
<rect x="10" y="9" width="28" height="14" rx="5" fill="#E9C46A"/>
<circle cx="24" cy="16" r="8" fill="#264653"/>
<circle cx="24" cy="16" r="3" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

TripodIcon.displayName = 'TripodIcon';

export default TripodIcon;
