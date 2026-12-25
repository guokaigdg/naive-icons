import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlaygroundIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 40L13 8H36L42 40M13 8L18 40" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M19 10L22 29M31 10L34 29" fill="none" strokeWidth={sw(3)}/>
<rect x="18" y="27" width="19" height="7" rx="3" fill="#E76F51" strokeWidth={sw(3)} transform="rotate(-8 27 30)"/>

    </svg>
  );
});

PlaygroundIcon.displayName = 'PlaygroundIcon';

export default PlaygroundIcon;
