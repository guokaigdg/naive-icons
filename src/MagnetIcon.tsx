import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MagnetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 10V26C8 47 40 47 40 26V10H30V26C30 34 18 34 18 26V10Z" fill="#E76F51"/>
<rect x="7" y="7" width="12" height="10" rx="2" fill="#FAEDCD"/>
<rect x="29" y="7" width="12" height="10" rx="2" fill="#FAEDCD"/>

    </svg>
  );
});

MagnetIcon.displayName = 'MagnetIcon';

export default MagnetIcon;
