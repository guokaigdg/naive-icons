import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BellPepperIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M23 15Q22 6 29 6" fill="none" stroke="#588157" strokeWidth={sw(5)}/>
<path d="M24 14C16 8 6 12 8 25Q10 43 19 39Q24 45 29 39Q39 43 40 24C42 13 33 8 24 14Z" fill="#E76F51"/>
<path d="M19 39Q16 33 17 27M29 39Q32 33 31 27" fill="none" strokeWidth={sw(2.8)}/>
<path d="M13 23Q13 18 17 18" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BellPepperIcon.displayName = 'BellPepperIcon';

export default BellPepperIcon;
