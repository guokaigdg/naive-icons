import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToasterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 26V17C6 9 17 4 23 8C30 4 38 12 31 17V26Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M11 26V21C5 15 14 10 21 14C28 10 39 14 32 21V26Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M13 37V41M31 37V41M37 27H42" fill="none" strokeWidth={sw(3)}/>
<rect x="6" y="21" width="31" height="17" rx="5" fill="#E76F51"/>
<path d="M13 26H23" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="30" cy="31" r="2.5" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

ToasterIcon.displayName = 'ToasterIcon';

export default ToasterIcon;
