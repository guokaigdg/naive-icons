import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StadiumIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 7V20M32 6V17" fill="none" strokeWidth={sw(2.5)}/>
<path d="M10 5L20 8L10 12ZM32 4L42 7L32 11Z" fill="#E76F51" stroke="none"/>
<path d="M6 23C6 9 42 9 42 23L38 35C35 43 13 43 10 35Z" fill="#264653"/>
<ellipse cx="24" cy="23" rx="18" ry="9" fill="#E76F51" strokeWidth={sw(3)}/>
<ellipse cx="24" cy="24" rx="13.5" ry="5.2" fill="#588157" stroke="none"/>
<path d="M24 19V29" fill="none" stroke="#FFFFFF" strokeWidth={sw(1.7)}/>
<path d="M16 34V36M24 35V38M32 34V36" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

StadiumIcon.displayName = 'StadiumIcon';

export default StadiumIcon;
