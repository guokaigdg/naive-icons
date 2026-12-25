import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShushIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="23" r="17" fill="#E9C46A"/>
<circle cx="17" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="28" r="4" fill="#2A2A2A" stroke="none"/>
<ellipse cx="14" cy="26" rx="3" ry="2.2" fill="#F4A6A4" stroke="none"/>
<ellipse cx="34" cy="26" rx="3" ry="2.2" fill="#F4A6A4" stroke="none"/>
<path d="M21 33V23C21 19 27 19 27 23V30L32 31Q36 32 35 36L33 42H21L16 36Q15 31 21 33Z" fill="#FAEDCD" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

ShushIcon.displayName = 'ShushIcon';

export default ShushIcon;
