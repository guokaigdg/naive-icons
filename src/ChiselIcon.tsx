import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChiselIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="17" y="5" width="14" height="18" rx="4" fill="#8B5E3C"/>
<rect x="16" y="21" width="16" height="4" rx="1" fill="#264653" stroke="none"/>
<path d="M19 25 H29 L31 40 H17 Z" fill="#FAEDCD"/>
<path d="M17 40 H31" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

ChiselIcon.displayName = 'ChiselIcon';

export default ChiselIcon;
