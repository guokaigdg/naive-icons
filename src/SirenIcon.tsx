import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SirenIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="12" y="9" width="24" height="29" rx="9" fill="#E76F51"/>
<rect x="7" y="33" width="33" height="8" rx="2" fill="#264653"/>
<path d="M18 24V19Q19 15 22 15" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>
<path d="M8 13L6 11M39 12L42 9" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

SirenIcon.displayName = 'SirenIcon';

export default SirenIcon;
