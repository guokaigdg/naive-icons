import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PliersIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-33 24 24)">
<path d="M21 8Q13 14 22 20Q33 29 33 40M27 8Q35 14 26 20Q15 29 15 38" fill="none" strokeWidth={sw(5)}/>
<path d="M17 30L15 38M31 30L33 40" fill="none" stroke="#2A9D8F" strokeWidth={sw(7)}/>
<circle cx="24" cy="21" r="5" fill="#E9C46A" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

PliersIcon.displayName = 'PliersIcon';

export default PliersIcon;
