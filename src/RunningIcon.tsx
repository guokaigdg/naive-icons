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

<path d="M7 11H15M6 18H11M6 25H8" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M18 11Q23 16 28 13L32 25Q43 28 42 36Q40 41 29 38L11 31Z" fill="#E9C46A"/>
<path d="M11 27L29 34Q37 36 42 33L42 38Q38 43 26 39L10 32Z" fill="#264653"/>
<path d="M25 20L30 18M27 25L31 23" fill="none" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

RunningIcon.displayName = 'RunningIcon';

export default RunningIcon;
