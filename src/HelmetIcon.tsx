import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelmetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 28 C9 15 16 8 24 8 C32 8 39 15 39 28 Z" fill="#E76F51"/>
<path d="M7 27 C7 25 9 24 11 24 H37 C39 24 41 25 41 28 C41 30 39 31 37 31 H11 C9 31 7 30 7 27 Z" fill="#264653"/>
<path d="M18 15 C21 12 27 12 30 15" stroke="#FAEDCD" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

HelmetIcon.displayName = 'HelmetIcon';

export default HelmetIcon;
