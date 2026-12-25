import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlameIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M23 6C25 16 8 18 9 30C11 46 40 45 39 24Q38 20 35 15Q34 21 30 22Q33 11 23 6Z" fill="#E76F51"/>
<path d="M24 22C22 29 15 31 19 37C23 42 33 37 30 31Q28 26 24 22Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

FlameIcon.displayName = 'FlameIcon';

export default FlameIcon;
