import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NerdIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M11 20.5 H8.5 M37 20.5 H39.5" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>
<circle cx="17" cy="20.5" r="6" fill="#FFFFFF"/>
<circle cx="31" cy="20.5" r="6" fill="#FFFFFF"/>
<path d="M23 20.5 H25" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<circle cx="17" cy="20.5" r="1.8" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="20.5" r="1.8" fill="#2A2A2A" stroke="none"/>
<path d="M19 30 C 21.5 33 26.5 33 29 30" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.6)} fill="none"/>
<rect x="21.5" y="30.5" width="5" height="4.5" rx="1" fill="#FFFFFF" strokeWidth={sw(2)}/>

    </svg>
  );
});

NerdIcon.displayName = 'NerdIcon';

export default NerdIcon;
