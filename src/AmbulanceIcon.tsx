import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AmbulanceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 14H28V21H36L42 30V36H6Z" fill="#FAEDCD"/>
<path d="M30 23H35L39 30H30Z" fill="#2A9D8F" stroke="none"/>
<path d="M17 19V29M12 24H22M13 10H20" fill="none" stroke="#E76F51" strokeWidth={sw(5)}/>
<circle cx="14" cy="36" r="5" fill="#264653"/>
<circle cx="34" cy="36" r="5" fill="#264653"/>
<circle cx="14" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="36" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

AmbulanceIcon.displayName = 'AmbulanceIcon';

export default AmbulanceIcon;
