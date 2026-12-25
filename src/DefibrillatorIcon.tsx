import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DefibrillatorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="8" width="33" height="32" rx="7" fill="#E76F51"/>
<path d="M24 34Q7 23 15 16Q19 12 24 16Q31 11 35 18Q39 24 24 34Z" fill="#FAEDCD" stroke="none"/>
<path d="M25 16L18 25H23L22 31L30 21H24Z" fill="#264653" stroke="none"/>

    </svg>
  );
});

DefibrillatorIcon.displayName = 'DefibrillatorIcon';

export default DefibrillatorIcon;
