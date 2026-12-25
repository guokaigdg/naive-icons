import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChevronsLeftIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(180 24 24)">
<path d="M9 13L20 24L9 35" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<path d="M25 13L36 24L25 35" fill="none" strokeWidth={sw(5)}/>
</g>

    </svg>
  );
});

ChevronsLeftIcon.displayName = 'ChevronsLeftIcon';

export default ChevronsLeftIcon;
