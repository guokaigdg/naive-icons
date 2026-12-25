import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PickaxeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(37 24 24)">
<rect x="20" y="20" width="7" height="22" rx="2" fill="#8B5E3C"/>
<path d="M6 22Q21 0 42 21Q24 14 6 22Z" fill="#2A9D8F"/>
</g>

    </svg>
  );
});

PickaxeIcon.displayName = 'PickaxeIcon';

export default PickaxeIcon;
