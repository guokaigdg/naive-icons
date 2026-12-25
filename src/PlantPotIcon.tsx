import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlantPotIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M23 27C12 28 7 21 6 14Q16 12 21 20Q18 7 29 5Q33 14 27 21Q34 12 42 15Q40 27 25 27Z" fill="#588157"/>
<path d="M11 27H37L34 39Q33 42 30 42H18Q15 42 14 39Z" fill="#E76F51"/>
<rect x="9" y="24" width="30" height="7" rx="3" fill="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

PlantPotIcon.displayName = 'PlantPotIcon';

export default PlantPotIcon;
