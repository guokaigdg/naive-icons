import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrainStationIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="18" width="32" height="22" fill="#FAEDCD"/>
<path d="M6 18 L24 8 L42 18 Z" fill="#264653"/>
<circle cx="24" cy="24" r="5" fill="#E9C46A"/>
<path d="M24 24 V21 M24 24 H27" strokeWidth={sw(2)} fill="none"/>
<rect x="18" y="31" width="12" height="9" fill="#264653" stroke="none"/>
<path d="M8 40 H40" strokeWidth={sw(3)}/>

    </svg>
  );
});

TrainStationIcon.displayName = 'TrainStationIcon';

export default TrainStationIcon;
