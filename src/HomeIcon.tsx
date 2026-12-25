import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HomeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 40V21L24 10L38 21V40Z" fill="#E9C46A"/>
<path d="M6 22L24 6L42 22L38 26L24 15L10 26Z" fill="#E76F51"/>
<rect x="20" y="27" width="8" height="13" rx="2" fill="#264653" stroke="none"/>

    </svg>
  );
});

HomeIcon.displayName = 'HomeIcon';

export default HomeIcon;
