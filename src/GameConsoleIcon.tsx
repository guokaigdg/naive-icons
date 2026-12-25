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

<rect x="6" y="13" width="34" height="22" rx="6" fill="#2A9D8F"/>
<rect x="14" y="11" width="20" height="26" rx="3" fill="#264653"/>
<rect x="33" y="13" width="9" height="22" rx="5" fill="#F4A6A4"/>
<path d="M20 26L27 21" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="10" cy="19" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="38" cy="30" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

GameConsoleIcon.displayName = 'GameConsoleIcon';

export default GameConsoleIcon;
