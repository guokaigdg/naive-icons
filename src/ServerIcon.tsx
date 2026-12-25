import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ServerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="8" width="33" height="14" rx="4" fill="#264653"/>
<rect x="7" y="26" width="33" height="14" rx="4" fill="#2A9D8F"/>
<circle cx="14" cy="15" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="14" cy="33" r="3" fill="#FAEDCD" stroke="none"/>
<path d="M22 15H33M22 33H33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

ServerIcon.displayName = 'ServerIcon';

export default ServerIcon;
