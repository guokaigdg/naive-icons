import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BathtubIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 21V13Q13 5 21 9L23 12M16 38L14 41M32 38L34 41" fill="none" strokeWidth={sw(4)}/>
<path d="M7 23H41Q40 37 30 37H18Q8 37 7 23Z" fill="#2A9D8F"/>
<path d="M6 22H42" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<rect x="13" y="25" width="18" height="3" rx="1" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BathtubIcon.displayName = 'BathtubIcon';

export default BathtubIcon;
