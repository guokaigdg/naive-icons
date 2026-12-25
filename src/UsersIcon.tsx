import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UsersIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="30" cy="16" r="8" fill="#E9C46A"/>
<path d="M20 37Q20 26 31 26Q42 26 42 37Z" fill="#E9C46A"/>
<circle cx="16" cy="19" r="7" fill="#2A9D8F"/>
<path d="M6 40C6 23 28 23 28 40Z" fill="#2A9D8F"/>

    </svg>
  );
});

UsersIcon.displayName = 'UsersIcon';

export default UsersIcon;
