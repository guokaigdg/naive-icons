import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClownIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="26" r="12.5" fill="#FFFFFF"/>
<path d="M17.5 12 C 17.5 7.5 20.5 5.5 24 5.5 C 27.5 5.5 30.5 7.5 30.5 12 Z" fill="#2A9D8F"/>
<rect x="14" y="10.5" width="20" height="4" rx="2" fill="#2A9D8F"/>
<circle cx="24" cy="27" r="3.4" fill="#E76F51"/>
<circle cx="19" cy="22" r="1.8" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="22" r="1.8" fill="#2A2A2A" stroke="none"/>
<path d="M16.5 30.5 C 19 37 29 37 31.5 30.5" stroke="#E76F51" strokeWidth={sw(3.2)} fill="none"/>

    </svg>
  );
});

ClownIcon.displayName = 'ClownIcon';

export default ClownIcon;
