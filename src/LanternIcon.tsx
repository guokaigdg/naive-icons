import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LanternIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 5V11" fill="none" strokeWidth={sw(3)}/>
<rect x="15" y="8" width="18" height="28" rx="2" fill="#2A2A2A" stroke="none"/>
<path d="M18 12H30C45 13 45 31 30 32H18C3 31 3 13 18 12Z" fill="#E76F51"/>
<path d="M17.5 14.5H30.5L35.5 19.5V24.5L30.5 29.5H17.5L12.5 24.5V19.5Z" fill="#E9C46A" stroke="none"/>
<path d="M18.8 16.6L20 17.5M17.4 19.6H21.6Q20.1 22.9 16.9 24.4M19.6 22.4V27.5M19.8 22.6L21.5 24.1M23.2 16.9H30.9M24 19.1H30.1V21.5H24ZM23.4 23.4H30.7V27.6H23.4ZM27 23.7V27.5M23.5 25.5H30.6" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(1.3)}/>
<path d="M24 35V42" fill="none" stroke="#E9C46A" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

LanternIcon.displayName = 'LanternIcon';

export default LanternIcon;
