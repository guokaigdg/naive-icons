import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloverIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 22 C18 20 13 15 15 11 C17 7 22 9 24 14 C26 9 31 7 33 11 C35 15 30 20 24 22 Z" fill="#588157"/>
<path d="M24 22 C18 24 13 29 15 33 C17 37 22 35 24 30 C26 35 31 37 33 33 C35 29 30 24 24 22 Z" fill="#2A9D8F"/>
<path d="M24 30 C24 35 26 39 30 42" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

CloverIcon.displayName = 'CloverIcon';

export default CloverIcon;
