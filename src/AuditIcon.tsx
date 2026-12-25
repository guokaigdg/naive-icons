import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AuditIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="8" width="27" height="33" rx="4" fill="#FAEDCD"/>
<rect x="15" y="6" width="15" height="8" rx="3" fill="#2A9D8F"/>
<path d="M15 21H26M15 28H21" fill="none" strokeWidth={sw(3)}/>
<circle cx="31" cy="29" r="9" fill="#2A9D8F"/>
<path d="M26 29L30 32L35 26" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M37 36L41 40" fill="none" strokeWidth={sw(5)}/>

    </svg>
  );
});

AuditIcon.displayName = 'AuditIcon';

export default AuditIcon;
