import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BellOffIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7V10" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="36" r="6" fill="#E76F51"/>
<path d="M11 35Q7 35 10 30L13 25V21C13 6 35 6 35 21V25L38 30Q41 35 37 35Z" fill="#E9C46A"/>
<path d="M19 22Q19 17 22 16" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M8 39L40 9" fill="none" stroke="#FAEDCD" strokeWidth={sw(6)}/>
<path d="M8 39L40 9" fill="none" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

BellOffIcon.displayName = 'BellOffIcon';

export default BellOffIcon;
