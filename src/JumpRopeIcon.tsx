import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JumpRopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 18V25C9 46 39 46 39 25V18" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<rect x="6" y="10" width="9" height="13" rx="3" fill="#E9C46A"/>
<rect x="33" y="9" width="9" height="14" rx="3" fill="#E76F51"/>

    </svg>
  );
});

JumpRopeIcon.displayName = 'JumpRopeIcon';

export default JumpRopeIcon;
