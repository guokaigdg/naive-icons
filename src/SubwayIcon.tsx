import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SubwayIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="8" width="28" height="28" rx="6" fill="#264653"/>
<rect x="14" y="12" width="20" height="12" rx="2" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="30" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="32" cy="30" r="2" fill="#E9C46A" stroke="none"/>
<path d="M14 36 L10 42 M34 36 L38 42" stroke={props.color ?? '#2A2A2A'} fill="none"/>

    </svg>
  );
});

SubwayIcon.displayName = 'SubwayIcon';

export default SubwayIcon;
