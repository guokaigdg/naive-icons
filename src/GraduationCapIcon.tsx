import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GraduationCapIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 20H34V34Q24 39 14 34Z" fill="#264653"/>
<path d="M6 20L24 10L42 20L24 28Z" fill="#2A9D8F"/>
<path d="M24 19L40 21V32" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
<circle cx="40" cy="34" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

GraduationCapIcon.displayName = 'GraduationCapIcon';

export default GraduationCapIcon;
