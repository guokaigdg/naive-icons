import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PigIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 19Q7 10 12 10L22 14M26 14L36 10Q41 10 38 19Z" fill="#F4A6A4"/>
<ellipse cx="24" cy="26" rx="15" ry="14" fill="#F4A6A4"/>
<circle cx="17" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="32" rx="8" ry="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="19" cy="32" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="32" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

PigIcon.displayName = 'PigIcon';

export default PigIcon;
