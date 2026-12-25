import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BowlingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M31 6Q23 6 27 16C31 24 19 30 25 40H38C44 30 32 24 35 16Q39 6 31 6Z" fill="#FAEDCD"/>
<path d="M28 17H35" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<circle cx="17" cy="30" r="11" fill="#264653"/>
<circle cx="12" cy="27" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="18" cy="25" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="14" cy="32" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BowlingIcon.displayName = 'BowlingIcon';

export default BowlingIcon;
