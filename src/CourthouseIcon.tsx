import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CourthouseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 40H40M10 35H38M13 18V35M24 18V35M35 18V35" fill="none" strokeWidth={sw(5)}/>
<path d="M6 19L24 9L42 19Z" fill="#FAEDCD"/>
<path d="M24 7H31" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<circle cx="24" cy="15" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CourthouseIcon.displayName = 'CourthouseIcon';

export default CourthouseIcon;
