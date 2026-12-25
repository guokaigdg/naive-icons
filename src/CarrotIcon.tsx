import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CarrotIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M26 18Q19 10 27 5Q32 6 30 13Q37 3 40 9Q41 12 35 16Q44 14 43 20Q40 24 30 22Z" fill="#588157" stroke="none"/>
<path d="M7 37Q14 19 21 15C29 9 40 20 33 28Q27 35 11 41Q5 43 7 37Z" fill="#E76F51"/>
<path d="M18 19L22 23M23 35L20 31" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

CarrotIcon.displayName = 'CarrotIcon';

export default CarrotIcon;
