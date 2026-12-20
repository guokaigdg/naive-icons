import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RiceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 24 L40 24 C40 34 34 40 24 40 C14 40 8 34 8 24 Z" fill="#2A9D8F"/>
<ellipse cx="24" cy="24" rx="16" ry="4" fill="#FFFFFF" stroke="none"/>
<path d="M20 17 C18 14 22 12 20 9 M28 17 C26 14 30 12 28 9" stroke="#FAEDCD" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

RiceIcon.displayName = 'RiceIcon';

export default RiceIcon;
