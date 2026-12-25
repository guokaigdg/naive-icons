import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhiteboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 32V40M36 32V40M8 41H16M32 41H40" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<rect x="6" y="8" width="36" height="26" rx="4" fill="#FFFFFF"/>
<path d="M14 26V22M21 26V17M28 26V20M35 26V14" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<rect x="18" y="6" width="12" height="5" rx="2" fill="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

WhiteboardIcon.displayName = 'WhiteboardIcon';

export default WhiteboardIcon;
