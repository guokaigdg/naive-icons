import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DeployIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="12" y="26" width="24" height="6" rx="2" fill="#264653"/>
<rect x="12" y="34" width="24" height="6" rx="2" fill="#264653"/>
<path d="M24 23 V7 M24 7 L18 13 M24 7 L30 13" stroke="#E76F51" strokeWidth={sw(3.2)} fill="none"/>
<circle cx="24" cy="21" r="2.6" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

DeployIcon.displayName = 'DeployIcon';

export default DeployIcon;
