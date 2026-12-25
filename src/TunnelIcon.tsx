import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TunnelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 40V24C7 1 41 1 41 24V40H33V24C33 12 15 12 15 24V40Z" fill="#264653"/>
<path d="M24 37V42M24 26V29" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>

    </svg>
  );
});

TunnelIcon.displayName = 'TunnelIcon';

export default TunnelIcon;
