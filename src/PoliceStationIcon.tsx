import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PoliceStationIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M5 17 L24 6 L43 17 Z" fill="#E76F51"/>
<rect x="7" y="17" width="34" height="23" fill="#264653"/>
<circle cx="24" cy="28" r="4" fill="#E9C46A"/>
<path d="M24 25 L25 28 L28 28 L26 30 L27 33 L24 31 L21 33 L22 30 L20 28 L23 28 Z" fill="#264653" stroke="none"/>

    </svg>
  );
});

PoliceStationIcon.displayName = 'PoliceStationIcon';

export default PoliceStationIcon;
