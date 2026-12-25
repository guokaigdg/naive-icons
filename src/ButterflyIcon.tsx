import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ButterflyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 18Q22 8 17 6M24 18Q26 8 31 6" fill="none" strokeWidth={sw(2.6)}/>
<path d="M24 20C10 4 1 10 8 24L14 27Q6 36 16 38Q23 39 24 32Q25 39 32 38Q42 36 34 27L40 24C47 10 38 4 24 20Z" fill="#E76F51"/>
<path d="M14 27L24 23L34 27Q41 36 31 38Q25 38 24 31Q23 38 17 38Q7 36 14 27Z" fill="#FAEDCD"/>
<path d="M24 17V31" fill="none" strokeWidth={sw(5)}/>

    </svg>
  );
});

ButterflyIcon.displayName = 'ButterflyIcon';

export default ButterflyIcon;
