import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PinIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(36 24 24)">
<path d="M24 29V43" fill="none" strokeWidth={sw(3.3)}/>
<path d="M15 8Q24 6 33 8V13L30 15V22Q37 25 37 30H11Q11 25 18 22V15L15 13Z" fill="#E76F51"/>
<path d="M21 12H27" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.8)}/>
</g>

    </svg>
  );
});

PinIcon.displayName = 'PinIcon';

export default PinIcon;
