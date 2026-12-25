import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChopsticksIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M33 6L38 9L13 42L11 41Z" fill="#8B5E3C" strokeWidth={sw(2.8)}/>
<path d="M20 6L25 8L9 41L7 40Z" fill="#E9C46A" strokeWidth={sw(2.8)}/>
<path d="M18 15L21 16M29 14L32 16" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

ChopsticksIcon.displayName = 'ChopsticksIcon';

export default ChopsticksIcon;
