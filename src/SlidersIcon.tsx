import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SlidersIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<line x1="6" y1="15" x2="42" y2="15" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)}/>
<line x1="6" y1="24" x2="42" y2="24" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)}/>
<line x1="6" y1="33" x2="42" y2="33" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)}/>
<circle cx="16" cy="15" r="4.6" fill="#E76F51"/>
<circle cx="32" cy="24" r="4.6" fill="#2A9D8F"/>
<circle cx="20" cy="33" r="4.6" fill="#E9C46A"/>

    </svg>
  );
});

SlidersIcon.displayName = 'SlidersIcon';

export default SlidersIcon;
