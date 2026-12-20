import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ExpandIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 18 L7 7" stroke="#E76F51" strokeWidth={sw(4)} fill="none"/>
<path d="M6 14 L6 6 L14 6 Z" fill="#E76F51" stroke="none"/>
<path d="M30 18 L41 7" stroke="#E76F51" strokeWidth={sw(4)} fill="none"/>
<path d="M42 14 L42 6 L34 6 Z" fill="#E76F51" stroke="none"/>
<path d="M18 30 L7 41" stroke="#E76F51" strokeWidth={sw(4)} fill="none"/>
<path d="M6 34 L6 42 L14 42 Z" fill="#E76F51" stroke="none"/>
<path d="M30 30 L41 41" stroke="#E76F51" strokeWidth={sw(4)} fill="none"/>
<path d="M42 34 L42 42 L34 42 Z" fill="#E76F51" stroke="none"/>
<circle cx="24" cy="24" r="3" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

ExpandIcon.displayName = 'ExpandIcon';

export default ExpandIcon;
