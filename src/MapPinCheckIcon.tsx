import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MapPinCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7 C 16.5 7 11.5 13 11.5 19.5 C 11.5 27 24 36 24 36 C 24 36 36.5 27 36.5 19.5 C 36.5 13 31.5 7 24 7 Z" fill="#E76F51"/>
<circle cx="24" cy="19.5" r="5.2" fill="#FAEDCD"/>
<path d="M20.6 19.4 L23.2 22 L27.8 16.4" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

MapPinCheckIcon.displayName = 'MapPinCheckIcon';

export default MapPinCheckIcon;
