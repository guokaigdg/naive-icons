import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhistleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 17C4 16 3 6 13 6Q19 6 21 13" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M9 17Q17 9 25 16L41 32L34 40L23 29Q16 35 10 29Q4 24 9 17Z" fill="#E76F51"/>
<circle cx="17" cy="23" r="5.5" fill="#FAEDCD" stroke="none"/>
<path d="M27 19L32 24L28.5 27.5L23.5 22.5Z" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

WhistleIcon.displayName = 'WhistleIcon';

export default WhistleIcon;
