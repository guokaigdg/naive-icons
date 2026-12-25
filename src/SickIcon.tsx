import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SickIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="23" cy="23" r="17.5" fill="#E9C46A"/>
<path d="M13 20L19 18M27 18L33 20M17 32Q21 27 26 31" fill="none" strokeWidth={sw(3)}/>
<ellipse cx="14" cy="25" rx="4" ry="2.6" fill="#F4A6A4" stroke="none"/>
<ellipse cx="32" cy="25" rx="4" ry="2.6" fill="#F4A6A4" stroke="none"/>
<path d="M25 34Q21 31 25 28L41 35Q45 40 39 42Z" fill="#FFFFFF" strokeWidth={sw(2.5)}/>
<path d="M30 33.5L39 38" fill="none" stroke="#E76F51" strokeWidth={sw(2)}/>
<circle cx="39" cy="38" r="2.4" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

SickIcon.displayName = 'SickIcon';

export default SickIcon;
