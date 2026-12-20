import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HikingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 11 L37 41 M37 11 L11 41" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M11 11 L18 19 M37 11 L30 19" stroke="#E76F51" strokeWidth={sw(5)} fill="none"/>
<circle cx="11" cy="11" r="3" fill="#8B5E3C"/>
<circle cx="37" cy="11" r="3" fill="#8B5E3C"/>
<ellipse cx="33.5" cy="37" rx="3" ry="1.5" fill="#2A9D8F" stroke="none"/>
<ellipse cx="14.5" cy="37" rx="3" ry="1.5" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

HikingIcon.displayName = 'HikingIcon';

export default HikingIcon;
