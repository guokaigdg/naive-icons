import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PhoneOutgoingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 12Q7 10 15 7L21 16L15 22Q20 29 27 29L33 24L41 33Q39 45 27 39Q9 32 7 12Z" fill="#2A9D8F"/>
<path d="M28 19L40 8M30 8H40V18" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

PhoneOutgoingIcon.displayName = 'PhoneOutgoingIcon';

export default PhoneOutgoingIcon;
