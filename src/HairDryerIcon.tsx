import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HairDryerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(12 24 24)">
<path d="M24 23H34L31 40Q28 43 22 40Z" fill="#2A9D8F"/>
<path d="M7 13L15 15C35 -1 50 23 36 29C29 33 21 28 15 25L7 27Z" fill="#E76F51"/>
<path d="M15 15V25" fill="none" strokeWidth={sw(3)}/>
<path d="M28 15V23M34 16V22" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

HairDryerIcon.displayName = 'HairDryerIcon';

export default HairDryerIcon;
