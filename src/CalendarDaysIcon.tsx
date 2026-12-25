import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CalendarDaysIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="10" width="34" height="31" rx="5" fill="#FAEDCD"/>
<rect x="9" y="12" width="30" height="7" rx="2" fill="#E76F51" stroke="none"/>
<path d="M16 6V14M32 6V14" fill="none" strokeWidth={sw(4)}/>
<path d="M8 20H40" fill="none" strokeWidth={sw(3)}/>
<path d="M15 24H19V28H15ZM22 24H26V28H22ZM30 24H34V28H30ZM15 32H19V36H15ZM22 32H26V36H22Z" fill="#264653" stroke="none"/>
<circle cx="32" cy="34" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CalendarDaysIcon.displayName = 'CalendarDaysIcon';

export default CalendarDaysIcon;
