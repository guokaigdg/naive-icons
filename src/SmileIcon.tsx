import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SmileIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="17" fill="#E9C46A"/>
<circle cx="17.5" cy="20" r="2.1" fill="#2A2A2A" stroke="none"/>
<circle cx="30.5" cy="20" r="2.1" fill="#2A2A2A" stroke="none"/>
<ellipse cx="14" cy="26" rx="3.6" ry="2.7" fill="#F4A6A4" stroke="none"/>
<ellipse cx="34" cy="26" rx="3.6" ry="2.7" fill="#F4A6A4" stroke="none"/>
<path d="M17 29Q24 37 31 29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

SmileIcon.displayName = 'SmileIcon';

export default SmileIcon;
