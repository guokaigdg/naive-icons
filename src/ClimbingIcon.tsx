import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClimbingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(24 24 24)">
<path d="M10 19C10 2 38 2 38 18Q38 24 32 34C26 44 10 40 10 28ZM17 19V28C17 34 23 35 26 30C29 25 31 21 31 18C31 11 17 11 17 19Z" fill="#E9C46A"/>
<rect x="8" y="17" width="11" height="12" rx="3" fill="#264653" strokeWidth={sw(3)}/>
<path d="M12 22H15M12 26H15" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<path d="M25 28C18 34 27 44 39 35" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
</g>

    </svg>
  );
});

ClimbingIcon.displayName = 'ClimbingIcon';

export default ClimbingIcon;
