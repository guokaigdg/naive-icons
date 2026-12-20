import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YogaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="21" width="28" height="16" rx="3" fill="#E76F51"/>
<ellipse cx="34" cy="29" rx="4" ry="8" fill="#FAEDCD"/>
<ellipse cx="34" cy="29" rx="1.8" ry="3.5" fill="#E76F51" stroke="none"/>
<rect x="8" y="9" width="12" height="9" rx="2" fill="#2A9D8F"/>
<rect x="18" y="20" width="4" height="18" rx="1" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

YogaIcon.displayName = 'YogaIcon';

export default YogaIcon;
