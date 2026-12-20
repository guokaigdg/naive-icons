import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScalpelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M32 8 L18 30" stroke="#264653" strokeWidth={sw(6)} fill="none"/>
<path d="M18 26 C14 31 11 36 9 41 C15 38 20 34 22 29 Z" fill="#FAEDCD"/>

    </svg>
  );
});

ScalpelIcon.displayName = 'ScalpelIcon';

export default ScalpelIcon;
