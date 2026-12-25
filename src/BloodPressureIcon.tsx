import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BloodPressureIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 25Q13 41 24 41H32Q41 41 39 25" fill="none" strokeWidth={sw(3)}/>
<rect x="6" y="6" width="24" height="26" rx="5" fill="#FAEDCD"/>
<rect x="10" y="10" width="16" height="12" rx="2" fill="#264653" stroke="none"/>
<path d="M13 16H15L17 13L20 19L23 16" fill="none" stroke="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="18" cy="27" r="2.3" fill="#2A9D8F" stroke="none"/>
<path d="M33 14C33 6 43 6 43 14Q43 21 40 26H36Q33 20 33 14Z" fill="#2A9D8F"/>

    </svg>
  );
});

BloodPressureIcon.displayName = 'BloodPressureIcon';

export default BloodPressureIcon;
