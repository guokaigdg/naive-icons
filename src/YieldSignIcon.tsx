import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YieldSignIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 9H39Q45 9 41 15L27 39Q24 44 21 39L7 15Q3 9 9 9Z" fill="#E76F51"/>
<path d="M15 15H33L24 31Z" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

YieldSignIcon.displayName = 'YieldSignIcon';

export default YieldSignIcon;
