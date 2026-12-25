import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirConditionerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="9" width="36" height="19" rx="5" fill="#FAEDCD"/>
<path d="M10 28L13 21H35L38 28Z" fill="#264653"/>
<rect x="29" y="13" width="8" height="4" rx="2" fill="#2A9D8F" stroke="none"/>
<path d="M15 34Q15 38 11 39M24 34V40M33 34Q33 38 37 39" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

AirConditionerIcon.displayName = 'AirConditionerIcon';

export default AirConditionerIcon;
