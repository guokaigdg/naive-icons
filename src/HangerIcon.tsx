import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HangerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 11Q19 6 24 6Q33 7 25 16V20M7 34H41" fill="none" strokeWidth={sw(3.5)}/>
<path d="M6 33Q5 29 11 26L21 19H27L40 27Q44 30 41 34L24 27L7 34Z" fill="#8B5E3C"/>

    </svg>
  );
});

HangerIcon.displayName = 'HangerIcon';

export default HangerIcon;
