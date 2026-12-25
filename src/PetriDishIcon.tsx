import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PetriDishIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-11 24 24)">
<path d="M7.5 21H40.5V27C40.5 42 7.5 42 7.5 27Z" fill="#2A9D8F"/>
<ellipse cx="24" cy="20" rx="16.5" ry="10.5" fill="#FAEDCD"/>
<ellipse cx="17" cy="19" rx="4.8" ry="3.7" fill="#E76F51" stroke="none"/>
<circle cx="27" cy="23" r="3.8" fill="#2A9D8F" stroke="none"/>
<circle cx="32.5" cy="16.5" r="2.5" fill="#588157" stroke="none"/>
<path d="M14 33Q18 35 24 35" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
</g>

    </svg>
  );
});

PetriDishIcon.displayName = 'PetriDishIcon';

export default PetriDishIcon;
