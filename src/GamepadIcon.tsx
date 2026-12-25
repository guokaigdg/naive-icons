import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GamepadIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 12Q11 10 9 20L6 32C6 39 13 40 19 31H29C35 40 42 39 42 32L39 20Q37 10 31 12Q24 15 17 12Z" fill="#264653"/>
<path d="M12 22H20M16 18V26" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>
<circle cx="34" cy="20" r="3" fill="#E76F51" stroke="none"/>
<circle cx="29" cy="25" r="3" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

GamepadIcon.displayName = 'GamepadIcon';

export default GamepadIcon;
