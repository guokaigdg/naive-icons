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

<path d="M7 26Q7 21 10 18C6 7 21 5 23 14H25C27 5 42 7 38 18Q42 22 41 28C40 43 6 43 7 26Z" fill="#588157"/>
<path d="M10 28Q24 23 38 28C36 39 12 39 10 28Z" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="16" r="4.7" fill="#FFFFFF" stroke="none"/>
<circle cx="32" cy="16" r="4.7" fill="#FFFFFF" stroke="none"/>
<circle cx="16" cy="16" r="2.5" fill="#2A2A2A" stroke="none"/>
<circle cx="32" cy="16" r="2.5" fill="#2A2A2A" stroke="none"/>
<path d="M16 28Q24 34 32 28" fill="none" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

FrogIcon.displayName = 'FrogIcon';

export default FrogIcon;
