import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SlidesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="32" height="22" rx="3" fill="#FAEDCD"/>
<rect x="13" y="14" width="14" height="12" rx="2" fill="#E76F51"/>
<path d="M31 16 H37 M31 21 H37 M31 26 H35" stroke="#264653" strokeWidth={sw(2.2)} fill="none"/>
<path d="M24 31 V39 M17 41 H31" stroke="#8B5E3C" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

SlidesIcon.displayName = 'SlidesIcon';

export default SlidesIcon;
