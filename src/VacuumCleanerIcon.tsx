import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VacuumCleanerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M22 36L31 14Q41 14 41 9Q41 6 37 6H33Q30 6 28 11L25 19" fill="none" strokeWidth={sw(4)}/>
<path d="M14 28L20 14L33 19L27 31Q24 35 14 28Z" fill="#E76F51"/>
<path d="M23 21L20 27" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M9 35L27 35Q33 35 34 42H6Z" fill="#264653"/>

    </svg>
  );
});

VacuumCleanerIcon.displayName = 'VacuumCleanerIcon';

export default VacuumCleanerIcon;
