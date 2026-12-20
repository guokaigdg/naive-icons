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

<path d="M6 16 C14 4 34 4 42 16 C34 14 14 14 6 16 Z" fill="#FAEDCD"/>
<path d="M24 12 V41" stroke="#8B5E3C" strokeWidth={sw(6)} fill="none"/>
<rect x="20" y="11" width="8" height="5" rx="2" fill="#264653" stroke="none"/>

    </svg>
  );
});

PickaxeIcon.displayName = 'PickaxeIcon';

export default PickaxeIcon;
