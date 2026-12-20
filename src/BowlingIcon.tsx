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

<circle cx="17" cy="29" r="12" fill="#264653"/>
<circle cx="14" cy="25" r="1.8" fill="#FAEDCD" stroke="none"/>
<circle cx="20" cy="25" r="1.8" fill="#FAEDCD" stroke="none"/>
<circle cx="17" cy="31" r="1.8" fill="#FAEDCD" stroke="none"/>
<path d="M35 9 C37 9 37 12 36 15 C35 18 34 20 34 23 C34 26 39 30 39 35 C39 39 36 41 32 41 C28 41 25 39 25 35 C25 30 30 26 30 23 C30 20 29 18 28 15 C27 12 27 9 29 9 C30 8 34 8 35 9 Z" fill="#FAEDCD"/>
<path d="M28 16 H36" stroke="#E76F51" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

BowlingIcon.displayName = 'BowlingIcon';

export default BowlingIcon;
