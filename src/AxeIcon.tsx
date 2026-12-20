import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AxeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M31 14 V41" stroke="#8B5E3C" strokeWidth={sw(6)} fill="none"/>
<path d="M31 7 C21 6 11 11 8 20 C14 19 21 23 25 29 L31 27 Z" fill="#FAEDCD"/>
<rect x="29" y="8" width="8" height="18" rx="3" fill="#264653"/>

    </svg>
  );
});

AxeIcon.displayName = 'AxeIcon';

export default AxeIcon;
