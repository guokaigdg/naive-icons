import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WinkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<circle cx="17" cy="19" r="3" fill="#2A2A2A" stroke="none"/>
<path d="M27 20Q31 16 35 20M16 27Q24 38 33 26" fill="none" strokeWidth={sw(3)}/>
<circle cx="34" cy="25" r="3" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

WinkIcon.displayName = 'WinkIcon';

export default WinkIcon;
