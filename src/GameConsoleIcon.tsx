import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GameConsoleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="17" width="36" height="20" rx="5" fill="#264653"/>
<path d="M11 26 H30" stroke="#FAEDCD" strokeWidth={sw(3)} fill="none"/>
<path d="M11 21.5 H20" stroke="#E76F51" strokeWidth={sw(2.2)} fill="none"/>
<circle cx="36" cy="21.5" r="2" fill="#FAEDCD" stroke="none"/>
<rect x="30" y="30" width="4.5" height="3" rx="1" fill="#FAEDCD" stroke="none"/>
<rect x="36" y="30" width="4.5" height="3" rx="1" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

GameConsoleIcon.displayName = 'GameConsoleIcon';

export default GameConsoleIcon;
