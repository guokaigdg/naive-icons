import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeartCrackIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 40C12 33 1 21 8 12Q15 5 24 14Q33 4 40 13C47 23 34 34 24 40Z" fill="#E76F51"/>
<path d="M24 14L19 24L28 22L24 33" fill="none" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

HeartCrackIcon.displayName = 'HeartCrackIcon';

export default HeartCrackIcon;
