import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HospitalBedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 40V15M41 40V26M7 34H41" fill="none" strokeWidth={sw(4)}/>
<rect x="8" y="19" width="13" height="10" rx="3" fill="#FAEDCD"/>
<rect x="21" y="20" width="20" height="12" rx="4" fill="#2A9D8F"/>
<path d="M30 7V15M26 11H34" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

HospitalBedIcon.displayName = 'HospitalBedIcon';

export default HospitalBedIcon;
