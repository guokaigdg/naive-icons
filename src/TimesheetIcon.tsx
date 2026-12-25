import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TimesheetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="7" width="29" height="34" rx="4" fill="#FAEDCD"/>
<path d="M16 13H30" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<path d="M15 21H23M15 28H19M15 35H19" fill="none" strokeWidth={sw(3)}/>
<circle cx="32" cy="26" r="10" fill="#E9C46A"/>
<path d="M32 21V27L36 29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

TimesheetIcon.displayName = 'TimesheetIcon';

export default TimesheetIcon;
