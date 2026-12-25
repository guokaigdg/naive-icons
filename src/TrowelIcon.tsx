import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrowelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-43 24 24)">
<path d="M24 15V25" fill="none" strokeWidth={sw(4)}/>
<rect x="19" y="2" width="10" height="13" rx="5" fill="#8B5E3C"/>
<path d="M23 7V10" fill="none" stroke="#E9C46A" strokeWidth={sw(2.5)}/>
<path d="M14 30C10 19 38 19 34 30Q31 39 24 46Q17 39 14 29Z" fill="#2A9D8F"/>
<path d="M19 30Q19 32 23 37" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

TrowelIcon.displayName = 'TrowelIcon';

export default TrowelIcon;
