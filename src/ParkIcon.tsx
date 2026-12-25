import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ParkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 28Q4 24 8 18Q11 6 16 6Q22 6 25 18Q32 29 18 30Q12 30 8 28Z" fill="#588157"/>
<path d="M16 21V40M25 33V39M38 33V39" fill="none" strokeWidth={sw(4)}/>
<path d="M23 22L25 32H41M37 23L38 32" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<path d="M23 23H38" fill="none" stroke="#E9C46A" strokeWidth={sw(5)}/>
<path d="M6 41H42" fill="none" stroke="#588157" strokeWidth={sw(3)}/>

    </svg>
  );
});

ParkIcon.displayName = 'ParkIcon';

export default ParkIcon;
