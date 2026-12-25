import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DroneIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 11L36 37M12 37L36 11" fill="none" strokeWidth={sw(4)}/>
<path d="M18 14Q24 12 30 14L31 30Q24 38 17 30Z" fill="#2A9D8F"/>
<path d="M21 20H27" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M6 15L18 7M30 41L42 33M8 31L16 42M32 6L40 17" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<circle cx="12" cy="11" r="2.3" fill="#2A2A2A" stroke="none"/>
<circle cx="36" cy="37" r="2.3" fill="#2A2A2A" stroke="none"/>
<circle cx="12" cy="37" r="2.3" fill="#2A2A2A" stroke="none"/>
<circle cx="36" cy="11" r="2.3" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

DroneIcon.displayName = 'DroneIcon';

export default DroneIcon;
