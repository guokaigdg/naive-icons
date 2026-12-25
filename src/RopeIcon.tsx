import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 39C17 28 33 27 33 16C33 3 10 5 10 18C10 31 36 21 39 34" fill="none" strokeWidth={sw(8)}/>
<path d="M17 39C17 28 33 27 33 16C33 3 10 5 10 18C10 31 36 21 39 34" fill="none" stroke="#E9C46A" strokeWidth={sw(3.5)}/>
<rect x="16" y="21" width="13" height="10" rx="4" fill="#8B5E3C" strokeWidth={sw(2.5)} transform="rotate(-22 22 26)"/>
<path d="M21 24L23 28" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

RopeIcon.displayName = 'RopeIcon';

export default RopeIcon;
