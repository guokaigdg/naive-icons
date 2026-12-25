import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BurgerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 30H41V34Q41 39 36 39H12Q7 39 7 34Z" fill="#E9C46A"/>
<rect x="6" y="22" width="35" height="9" rx="4" fill="#8B5E3C"/>
<path d="M7 22L15 27L23 21L31 26L41 22" fill="none" stroke="#588157" strokeWidth={sw(3)}/>
<path d="M6 20C6 5 42 5 42 20Z" fill="#E9C46A"/>
<circle cx="16" cy="16" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="23" cy="13" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="32" cy="16" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BurgerIcon.displayName = 'BurgerIcon';

export default BurgerIcon;
