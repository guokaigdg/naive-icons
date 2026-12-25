import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 43V10M17 18L14 6M31 18L34 6M14 26L9 14M34 26L39 14" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>
<path d="M24 21Q16 15 24 6Q32 15 24 21Z" fill="#E9C46A"/>
<path d="M24 28Q12 26 14 15Q24 17 24 28Q36 26 34 15Q24 17 24 28Z" fill="#E9C46A"/>
<path d="M24 37Q11 35 11 24Q24 24 24 37Q37 35 37 24Q24 24 24 37Z" fill="#E9C46A"/>

    </svg>
  );
});

WheatIcon.displayName = 'WheatIcon';

export default WheatIcon;
