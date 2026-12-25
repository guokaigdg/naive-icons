import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SawIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 26L29 10L36 21L32 26L28 25L25 30L21 29L18 34L14 33L11 38Z" fill="#FAEDCD"/>
<path d="M26 12L33 7Q35 6 37 9L42 17Q43 19 41 21L35 25Z" fill="#8B5E3C"/>
<path d="M33 13L37 19" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M12 26L23 19" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

SawIcon.displayName = 'SawIcon';

export default SawIcon;
