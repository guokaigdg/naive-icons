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

<rect x="9" y="9" width="30" height="27" rx="6" fill="#264653"/>
<rect x="13" y="18" width="22" height="8" rx="2" fill="#FAEDCD" stroke="none"/>
<path d="M17 12H31" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>
<circle cx="15" cy="31" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="33" cy="31" r="2" fill="#E9C46A" stroke="none"/>
<path d="M16 36L12 41M32 36L36 41" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

TrainStationIcon.displayName = 'TrainStationIcon';

export default TrainStationIcon;
