import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LayoutDashboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="7" width="15" height="19" rx="4" fill="#2A9D8F"/>
<rect x="28" y="7" width="13" height="10" rx="4" fill="#E9C46A"/>
<rect x="7" y="31" width="15" height="10" rx="4" fill="#F4A6A4"/>
<rect x="28" y="22" width="13" height="19" rx="4" fill="#264653"/>

    </svg>
  );
});

LayoutDashboardIcon.displayName = 'LayoutDashboardIcon';

export default LayoutDashboardIcon;
