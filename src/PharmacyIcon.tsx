import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PharmacyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 16H39V40H9Z" fill="#FAEDCD"/>
<path d="M6 18L10 8H38L42 18Q38 24 33 18Q29 24 24 18Q19 24 15 18Q10 24 6 18Z" fill="#2A9D8F"/>
<path d="M17 10H21L20 18H15ZM27 10H31L33 18H28Z" fill="#FAEDCD" stroke="none"/>
<path d="M24 25V36M18 30H30" fill="none" stroke="#588157" strokeWidth={sw(4)}/>

    </svg>
  );
});

PharmacyIcon.displayName = 'PharmacyIcon';

export default PharmacyIcon;
