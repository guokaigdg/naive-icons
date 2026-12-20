import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SwimmingPoolIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="18" width="36" height="20" rx="4" fill="#2A9D8F"/>
<path d="M6 26 H42 M6 32 H42" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>
<path d="M16 18 V38 M32 18 V38" stroke="#FFFFFF" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

SwimmingPoolIcon.displayName = 'SwimmingPoolIcon';

export default SwimmingPoolIcon;
