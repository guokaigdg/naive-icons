import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TreeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 34C2 35 4 21 11 19C7 9 22 4 27 9Q39 8 37 20C48 25 38 37 30 34Z" fill="#588157"/>
<path d="M19 41Q23 31 14 23L23 28L25 18L27 28L34 23Q27 33 29 41Z" fill="#8B5E3C"/>
<ellipse cx="17" cy="15" rx="3" ry="2" fill="#FAEDCD" stroke="none" transform="rotate(-23 17 15)"/>

    </svg>
  );
});

TreeIcon.displayName = 'TreeIcon';

export default TreeIcon;
