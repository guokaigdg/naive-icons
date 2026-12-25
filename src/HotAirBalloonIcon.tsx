import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HotAirBalloonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 33C1 21 8 6 24 6C40 6 47 21 29 33Z" fill="#E76F51"/>
<path d="M22 30C15 13 20 8 24 8C28 8 34 13 26 30Z" fill="#FAEDCD" stroke="none"/>
<rect x="18" y="31" width="12" height="11" rx="2" fill="#8B5E3C"/>

    </svg>
  );
});

HotAirBalloonIcon.displayName = 'HotAirBalloonIcon';

export default HotAirBalloonIcon;
