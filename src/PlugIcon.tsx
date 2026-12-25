import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlugIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(32 24 24)">
<path d="M17 7V16M31 7V16M24 32V42" fill="none" strokeWidth={sw(5)}/>
<path d="M10 16H38V22Q38 34 24 34Q10 34 10 22Z" fill="#2A9D8F"/>
<path d="M16 23H29" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

PlugIcon.displayName = 'PlugIcon';

export default PlugIcon;
