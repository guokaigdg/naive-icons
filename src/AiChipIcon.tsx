import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AiChipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="11" y="11" width="26" height="26" rx="4" fill="#264653"/>
<rect x="18" y="18" width="12" height="12" rx="2" fill="#2A9D8F"/>
<path d="M16 11 V6 M24 11 V6 M32 11 V6 M16 37 V42 M24 37 V42 M32 37 V42 M11 16 H6 M11 24 H6 M11 32 H6 M37 16 H42 M37 24 H42 M37 32 H42" stroke="#8B5E3C" strokeWidth={sw(2.2)} fill="none"/>

    </svg>
  );
});

AiChipIcon.displayName = 'AiChipIcon';

export default AiChipIcon;
