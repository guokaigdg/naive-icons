import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TelescopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 25.5 L33 13" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(10)} fill="none"/>
<path d="M9 25.5 L33 13" stroke="#264653" strokeWidth={sw(5.5)} fill="none"/>
<circle cx="34.5" cy="12" r="5" fill="#2A9D8F" strokeWidth={sw(3)}/>
<circle cx="7.5" cy="26.5" r="3.2" fill="#E9C46A" strokeWidth={sw(2.6)}/>
<path d="M22 19 L12 42 M22 19 L32 42 M22 19 V30" strokeWidth={sw(3)} fill="none"/>
<path d="M8 43 H38" strokeWidth={sw(2.6)} fill="none"/>

    </svg>
  );
});

TelescopeIcon.displayName = 'TelescopeIcon';

export default TelescopeIcon;
