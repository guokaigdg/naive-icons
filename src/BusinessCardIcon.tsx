import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BusinessCardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="9" width="31" height="23" rx="3" fill="#2A9D8F" transform="rotate(-11 21 20)"/>
<rect x="11" y="16" width="31" height="23" rx="3" fill="#FAEDCD"/>
<circle cx="19" cy="25" r="3.5" fill="#E76F51" stroke="none"/>
<path d="M27 24H36M17 32H35" fill="none" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

BusinessCardIcon.displayName = 'BusinessCardIcon';

export default BusinessCardIcon;
