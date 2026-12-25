import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ArrowLeftCircleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(180 24 24)">
<circle cx="24" cy="24" r="18" fill="#FAEDCD"/>
<path d="M13 24H33M24 15L33 24L24 33" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
</g>

    </svg>
  );
});

ArrowLeftCircleIcon.displayName = 'ArrowLeftCircleIcon';

export default ArrowLeftCircleIcon;
