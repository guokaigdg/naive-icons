import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LaptopIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="10" width="30" height="24" rx="3" fill="#264653"/>
<rect x="13" y="14" width="22" height="16" rx="1" fill="#2A9D8F" stroke="none"/>
<path d="M9 33H39L42 39H6Z" fill="#FAEDCD"/>
<path d="M20 23L24 27L30 20" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>

    </svg>
  );
});

LaptopIcon.displayName = 'LaptopIcon';

export default LaptopIcon;
