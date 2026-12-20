import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SurprisedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="16" fill="#E9C46A"/>
<circle cx="18" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M15 14 Q 18 11 21 13" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.2)} fill="none"/>
<path d="M27 13 Q 30 11 33 14" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.2)} fill="none"/>
<circle cx="24" cy="31" r="4" fill="#2A2A2A" stroke="none"/>
<circle cx="13.5" cy="25" r="2.2" fill="#F4A6A4" stroke="none"/>
<circle cx="34.5" cy="25" r="2.2" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

SurprisedIcon.displayName = 'SurprisedIcon';

export default SurprisedIcon;
