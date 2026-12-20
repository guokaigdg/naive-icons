import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RunningIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 32 C12 26 12 18 13 14 C14 11 16 10 18 11 C20 12 20 15 20 17 C20 19 22 21 24 20 C26 19 27 17 29 16 L32 17 C36 19 39 22 42 25 C43 27 43 30 41 31 C40 32 39 32 37 32 Z" fill="#E76F51"/>
<rect x="12" y="30" width="30" height="9" rx="4.5" fill="#FAEDCD"/>
<path d="M26 20 L31 22 M25 24 L30 26" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>
<path d="M4.9 19 H9 M6 25 H9" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

RunningIcon.displayName = 'RunningIcon';

export default RunningIcon;
