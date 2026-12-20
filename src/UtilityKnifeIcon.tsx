import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UtilityKnifeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 26 H30 V13 L24 6 L18 13 Z" fill="#FAEDCD"/>
<rect x="16" y="26" width="16" height="16" rx="3" fill="#264653"/>
<rect x="21" y="30" width="6" height="6" rx="1.5" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

UtilityKnifeIcon.displayName = 'UtilityKnifeIcon';

export default UtilityKnifeIcon;
