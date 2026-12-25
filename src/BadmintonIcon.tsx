import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BadmintonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(38 23 24)">
<path d="M17 32L8 15Q7 12 12 10L18 9Q23 3 30 9Q41 10 40 15L31 32Z" fill="#FAEDCD"/>
<path d="M18 10L22 29M30 10L26 29" fill="none" strokeWidth={sw(2.5)}/>
<path d="M15 23Q24 21 33 23" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.5)}/>
<path d="M16 30Q24 28 32 30C35 46 13 46 16 30Z" fill="#E76F51"/>
</g>

    </svg>
  );
});

BadmintonIcon.displayName = 'BadmintonIcon';

export default BadmintonIcon;
