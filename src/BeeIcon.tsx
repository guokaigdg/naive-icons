import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BeeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-13 24 24)">
<path d="M22 19C9 18 11 2 19 7Q25 9 22 19Q29 2 35 10Q40 19 22 19Z" fill="#FAEDCD"/>
<ellipse cx="21" cy="27" rx="13" ry="11" fill="#E9C46A"/>
<path d="M16 18Q20 27 17 37M24 17Q29 27 25 37" fill="none" strokeWidth={sw(4)}/>
<path d="M8 27L5 27M34 21L38 16" fill="none" strokeWidth={sw(3)}/>
<circle cx="34" cy="26" r="7" fill="#264653"/>
<circle cx="36" cy="25" r="2" fill="#FAEDCD" stroke="none"/>
</g>

    </svg>
  );
});

BeeIcon.displayName = 'BeeIcon';

export default BeeIcon;
