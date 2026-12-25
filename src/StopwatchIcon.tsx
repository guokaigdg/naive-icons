import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StopwatchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7V12M19 7H29M35 17L39 13" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="26" r="15" fill="#2A9D8F"/>
<circle cx="24" cy="26" r="10" fill="#FAEDCD" stroke="none"/>
<path d="M24 26L30 20" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

StopwatchIcon.displayName = 'StopwatchIcon';

export default StopwatchIcon;
