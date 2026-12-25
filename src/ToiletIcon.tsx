import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToiletIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="8" width="12" height="20" rx="2" fill="#2A9D8F"/>
<path d="M8 23H41Q40 32 30 34L32 41H13L15 32Q9 31 8 23Z" fill="#FAEDCD"/>
<rect x="16" y="20" width="26" height="6" rx="3" fill="#2A9D8F" strokeWidth={sw(2.8)}/>
<path d="M11 13H14" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.4)}/>

    </svg>
  );
});

ToiletIcon.displayName = 'ToiletIcon';

export default ToiletIcon;
