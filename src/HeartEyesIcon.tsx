import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeartEyesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M16 26Q6 18 12 15Q14 13 17 16Q21 12 23 16Q25 20 16 26M31 26Q22 18 28 15Q30 13 32 16Q36 12 38 16Q40 20 31 26Z" fill="#E76F51" stroke="none"/>
<path d="M18 30Q24 37 30 29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

HeartEyesIcon.displayName = 'HeartEyesIcon';

export default HeartEyesIcon;
