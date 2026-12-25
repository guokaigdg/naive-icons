import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NailIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(0 2)">
<g transform="rotate(37 24 24)">
<path d="M20 14H28V32L24 42L20 32Z" fill="#264653"/>
<rect x="12" y="7" width="24" height="9" rx="3" fill="#2A9D8F"/>
</g>
</g>

    </svg>
  );
});

NailIcon.displayName = 'NailIcon';

export default NailIcon;
