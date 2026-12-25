import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkullIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 41V34Q7 31 7 22C7 1 41 1 41 22Q41 31 31 34V41Z" fill="#FAEDCD"/>
<circle cx="16" cy="22" r="5" fill="#2A2A2A" stroke="none"/>
<circle cx="32" cy="22" r="5" fill="#2A2A2A" stroke="none"/>
<path d="M24 26L20 32H28Z" fill="#2A2A2A" stroke="none"/>
<path d="M22 37V41M27 37V41" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

SkullIcon.displayName = 'SkullIcon';

export default SkullIcon;
