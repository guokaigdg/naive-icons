import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StethoscopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 9V17Q10 26 20 26Q30 26 30 17V9M20 26V32Q20 40 29 40Q37 40 37 30" fill="none" strokeWidth={sw(4)}/>
<path d="M10 9H14M26 9H30" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<circle cx="36" cy="26" r="6" fill="#E9C46A"/>

    </svg>
  );
});

StethoscopeIcon.displayName = 'StethoscopeIcon';

export default StethoscopeIcon;
