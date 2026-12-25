import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PizzaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-15 24 24)">
<path d="M5 33L30 9Q41 20 36 35L5 36Z" fill="#E9C46A"/>
<path d="M28 12L32 7Q43 17 40 37H34Q35 22 28 12Z" fill="#8B5E3C" strokeWidth={sw(3)}/>
<circle cx="25" cy="21" r="3" fill="#E76F51" stroke="none"/>
<circle cx="18" cy="30" r="3" fill="#E76F51" stroke="none"/>
<circle cx="29" cy="30" r="3" fill="#E76F51" stroke="none"/>
</g>

    </svg>
  );
});

PizzaIcon.displayName = 'PizzaIcon';

export default PizzaIcon;
