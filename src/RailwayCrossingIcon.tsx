import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RailwayCrossingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 39V25H20V39Z" fill="#264653"/>
<path d="M10 22L37 7L41 14L16 30Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M20 18L25 15L27 21L22 24M30 12L35 9L37 15L32 18Z" fill="#E76F51" stroke="none"/>
<circle cx="14" cy="25" r="7" fill="#E9C46A" strokeWidth={sw(3)}/>
<circle cx="14" cy="25" r="2.5" fill="#2A2A2A" stroke="none"/>
<path d="M6 40H24" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

RailwayCrossingIcon.displayName = 'RailwayCrossingIcon';

export default RailwayCrossingIcon;
