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

<rect x="7" y="16" width="34" height="24" rx="2" fill="#264653"/>
<rect x="19" y="30" width="10" height="10" rx="1" fill="#FAEDCD" stroke="none"/>
<path d="M12 24H15M33 24H36M12 30H15M33 30H36" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 6Q28 9 34 10Q34 23 24 26Q14 23 14 10Q20 9 24 6Z" fill="#E9C46A"/>
<path d="M24 10L26 14L30 15L27 18L27 21L24 19L20 21L21 17L18 15L22 14Z" fill="#264653" stroke="none"/>

    </svg>
  );
});

PoliceStationIcon.displayName = 'PoliceStationIcon';

export default PoliceStationIcon;
