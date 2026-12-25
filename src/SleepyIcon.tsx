import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SleepyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="21" cy="25" r="16" fill="#E9C46A"/>
<path d="M10 23Q14 27 18 23M24 23Q28 27 32 23" fill="none" strokeWidth={sw(3)}/>
<ellipse cx="21" cy="30" rx="3" ry="4" fill="#2A2A2A" stroke="none"/>
<path d="M30 9H40L30 17H40" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

SleepyIcon.displayName = 'SleepyIcon';

export default SleepyIcon;
