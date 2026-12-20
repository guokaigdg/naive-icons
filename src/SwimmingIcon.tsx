import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SwimmingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="18" width="12" height="9" rx="4" fill="#2A9D8F"/>
<rect x="26" y="18" width="12" height="9" rx="4" fill="#2A9D8F"/>
<path d="M22 22 H26 M10 22 H6 M38 22 H42" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>
<path d="M12 21 H19 M29 21 H36" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>
<path d="M8 34 C12 31 16 37 20 34 C24 31 28 37 32 34 C36 31 40 37 42 34" stroke="#2A9D8F" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

SwimmingIcon.displayName = 'SwimmingIcon';

export default SwimmingIcon;
