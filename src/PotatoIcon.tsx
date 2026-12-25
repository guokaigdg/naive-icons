import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PotatoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 28C5 15 19 17 24 11C30 5 41 10 41 20C41 29 28 41 20 40Q8 41 7 28Z" fill="#E9C46A"/>
<circle cx="14" cy="28" r="2" fill="#8B5E3C" stroke="none"/>
<circle cx="25" cy="32" r="2" fill="#8B5E3C" stroke="none"/>
<circle cx="23" cy="23" r="2" fill="#8B5E3C" stroke="none"/>
<circle cx="34" cy="18" r="2" fill="#8B5E3C" stroke="none"/>
<path d="M17 21Q23 20 27 15" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

PotatoIcon.displayName = 'PotatoIcon';

export default PotatoIcon;
