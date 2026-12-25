import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CorkscrewIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-11 24 24)">
<path d="M24 11V18Q36 20 24 23T24 29T24 35" fill="none" strokeWidth={sw(3)}/>
<path d="M11 9Q24 11 37 9Q40 13 37 16Q24 14 11 16Q8 13 11 9Z" fill="#E76F51"/>
<rect x="17" y="31" width="14" height="10.5" rx="3" fill="#8B5E3C"/>
<path d="M22 34.5V38" fill="none" stroke="#E9C46A" strokeWidth={sw(2.6)}/>
</g>

    </svg>
  );
});

CorkscrewIcon.displayName = 'CorkscrewIcon';

export default CorkscrewIcon;
