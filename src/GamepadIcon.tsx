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

<path d="M12 18 C8 18 6 24 7 30 L9 39 C10 42 14 42 15 39 L17 33 L31 33 L33 39 C34 42 38 42 39 39 L41 30 C42 24 40 18 36 18 Z" fill="#E76F51"/>
<path d="M14 24 L14 30 M11 27 L17 27" stroke="#FAEDCD" strokeWidth={sw(2.5)} fill="none"/>
<circle cx="32" cy="24" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="37" cy="28" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

GamepadIcon.displayName = 'GamepadIcon';

export default GamepadIcon;
