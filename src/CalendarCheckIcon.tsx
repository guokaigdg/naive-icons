import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CalendarCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M16 29L22 35L33 25" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

CalendarCheckIcon.displayName = 'CalendarCheckIcon';

export default CalendarCheckIcon;
