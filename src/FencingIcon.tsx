import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FencingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 32 L38 10" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M32 32 L10 10" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<circle cx="14" cy="34" r="4.5" fill="#E9C46A"/>
<circle cx="34" cy="34" r="4.5" fill="#E9C46A"/>
<path d="M10.5 37.5 L7.5 40.5" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<path d="M37.5 37.5 L40.5 40.5" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<circle cx="7" cy="41" r="2.2" fill="#264653" stroke="none"/>
<circle cx="41" cy="41" r="2.2" fill="#264653" stroke="none"/>

    </svg>
  );
});

FencingIcon.displayName = 'FencingIcon';

export default FencingIcon;
