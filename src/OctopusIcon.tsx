import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OctopusIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 24C10 5 37 3 35 24Q36 32 41 24C46 34 36 36 32 32Q36 44 27 40L24 34Q20 44 15 39L16 32Q5 38 6 25Q10 31 13 24Z" fill="#F4A6A4"/>
<circle cx="19" cy="21" r="2.1" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="21" r="2.1" fill="#2A2A2A" stroke="none"/>
<path d="M21 26Q24 29 27 26" fill="none" strokeWidth={sw(2.4)}/>

    </svg>
  );
});

OctopusIcon.displayName = 'OctopusIcon';

export default OctopusIcon;
