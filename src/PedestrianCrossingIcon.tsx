import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PedestrianCrossingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="6" width="34" height="36" rx="5" fill="#264653"/>
<circle cx="27" cy="13" r="3" fill="#E9C46A" stroke="none"/>
<path d="M15 24L19 19L25 19L30 24H34M25 19L21 26L15 32M21 26L27 28L29 33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3.2)}/>
<path d="M13 37H17M22 37H26M31 37H35" fill="none" stroke="#E9C46A" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

PedestrianCrossingIcon.displayName = 'PedestrianCrossingIcon';

export default PedestrianCrossingIcon;
