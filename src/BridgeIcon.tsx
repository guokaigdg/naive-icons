import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BridgeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 35V23Q24 10 42 23V35H34C32 20 16 20 14 35Z" fill="#E9C46A"/>
<path d="M6 22V16M15 18V12M24 16V10M33 18V12M42 22V16M6 16Q24 5 42 16" fill="none" strokeWidth={sw(3)}/>
<path d="M9 39Q14 41 19 38Q24 35 29 38Q34 41 39 39" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

BridgeIcon.displayName = 'BridgeIcon';

export default BridgeIcon;
