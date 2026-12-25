import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpatulaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(34 24 24)">
<rect x="13" y="10" width="22" height="16" rx="4" fill="#E9C46A"/>
<path d="M24 27V41" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<path d="M19 15V21M24 15V21M29 15V21" fill="none" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

SpatulaIcon.displayName = 'SpatulaIcon';

export default SpatulaIcon;
