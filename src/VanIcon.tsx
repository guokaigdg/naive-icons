import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 13H32L41 24V35H7Z" fill="#FAEDCD"/>
<path d="M24 17H31L37 24H24Z" fill="#264653" stroke="none"/>
<rect x="11" y="17" width="9" height="8" rx="2" fill="#2A9D8F" stroke="none"/>
<path d="M9 29H39" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<circle cx="14" cy="36" r="5" fill="#264653"/>
<circle cx="34" cy="36" r="5" fill="#264653"/>
<circle cx="14" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="36" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

VanIcon.displayName = 'VanIcon';

export default VanIcon;
