import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JoystickIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 16V33" fill="none" strokeWidth={sw(6)}/>
<circle cx="24" cy="13" r="8" fill="#E76F51"/>
<path d="M12 28H36L41 35V41H7V35Z" fill="#2A9D8F"/>
<path d="M8 35H40" fill="none" strokeWidth={sw(3)}/>
<circle cx="32" cy="31" r="3" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

JoystickIcon.displayName = 'JoystickIcon';

export default JoystickIcon;
