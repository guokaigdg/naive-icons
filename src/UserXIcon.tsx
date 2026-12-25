import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UserXIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="18" cy="14" r="8" fill="#E76F51"/>
<path d="M6 39Q6 25 18 25Q30 25 30 39Z" fill="#2A9D8F"/>
<path d="M30 18L41 29M30 29L41 18" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

UserXIcon.displayName = 'UserXIcon';

export default UserXIcon;
