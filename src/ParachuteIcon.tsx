import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ParachuteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 23C6 1 42 1 42 23Q34 17 30 23Q24 17 18 23Q12 17 6 23Z" fill="#2A9D8F"/>
<path d="M7 23L20 35M41 23L28 35M18 23L23 35M30 23L25 35" fill="none" strokeWidth={sw(3)}/>
<rect x="18" y="31" width="12" height="10" rx="4" fill="#E9C46A"/>

    </svg>
  );
});

ParachuteIcon.displayName = 'ParachuteIcon';

export default ParachuteIcon;
