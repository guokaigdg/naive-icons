import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FrogIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="14" cy="14" r="6.5" fill="#588157"/>
<circle cx="34" cy="14" r="6.5" fill="#588157"/>
<circle cx="14" cy="14" r="3.5" fill="#FFFFFF" stroke="none"/>
<circle cx="34" cy="14" r="3.5" fill="#FFFFFF" stroke="none"/>
<circle cx="14" cy="15" r="1.8" fill="#2A2A2A" stroke="none"/>
<circle cx="34" cy="15" r="1.8" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="29" rx="16" ry="12" fill="#588157"/>
<path d="M13 29 Q 24 39 35 29" stroke={props.color ?? '#2A2A2A'} fill="none" strokeWidth={sw(2.5)}/>
<circle cx="11" cy="33" r="2" fill="#F4A6A4" stroke="none"/>
<circle cx="37" cy="33" r="2" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

FrogIcon.displayName = 'FrogIcon';

export default FrogIcon;
