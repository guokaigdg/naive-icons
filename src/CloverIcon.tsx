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

<g transform="rotate(-7 24 24)">
<path d="M24 26Q24 38 33 42" fill="none" stroke="#588157" strokeWidth={sw(4)}/>
<path d="M13 11C13 3 26 6 24 18C22 6 35 3 35 11C44 11 40 24 28 22C40 20 44 33 35 33C35 42 22 38 24 26C26 38 13 42 13 33C4 33 8 20 20 22C8 24 4 11 13 11Z" fill="#588157"/>
<circle cx="24" cy="22" r="3.5" fill="#E9C46A" stroke="none"/>
</g>

    </svg>
  );
});

CloverIcon.displayName = 'CloverIcon';

export default CloverIcon;
