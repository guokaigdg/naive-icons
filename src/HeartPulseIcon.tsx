import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeartPulseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 40C16 36 0 24 8 13Q14 4 24 14Q34 4 40 13C48 24 32 36 24 40Z" fill="#E76F51"/>
<path d="M10 24H18L21 18L26 29L29 23H37" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

HeartPulseIcon.displayName = 'HeartPulseIcon';

export default HeartPulseIcon;
