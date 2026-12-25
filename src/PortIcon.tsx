import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PortIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 8V38M7 12H34V20M17 12L11 19" fill="none" strokeWidth={sw(4)}/>
<rect x="8" y="20" width="27" height="13" rx="1" fill="#E76F51"/>
<path d="M6 28H41L35 37H15Z" fill="#264653"/>
<path d="M8 41Q15 37 23 41Q31 37 39 41" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

PortIcon.displayName = 'PortIcon';

export default PortIcon;
