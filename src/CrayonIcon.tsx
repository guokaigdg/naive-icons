import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrayonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(38 24 24)">
<path d="M16 13L21 4Q24 2 27 4L32 13V41Q24 45 16 41Z" fill="#E76F51"/>
<path d="M16 14Q24 17 32 14V35Q24 38 16 35Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<ellipse cx="24" cy="25" rx="4" ry="7" fill="#2A9D8F" stroke="none"/>
</g>

    </svg>
  );
});

CrayonIcon.displayName = 'CrayonIcon';

export default CrayonIcon;
