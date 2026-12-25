import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirportIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 28H31L39 42H9Z" fill="#264653"/>
<path d="M24 33V38" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 6V13M6 18L24 20L42 18M11 19V23M37 19V23" fill="none" strokeWidth={sw(4)}/>
<ellipse cx="24" cy="19" rx="8" ry="9" fill="#2A9D8F"/>
<path d="M21 17H27" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

AirportIcon.displayName = 'AirportIcon';

export default AirportIcon;
