import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BlenderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M33 11Q45 10 40 21Q38 25 31 25" fill="none" strokeWidth={sw(3)}/>
<path d="M10 10H34L31 30H15Z" fill="#FAEDCD"/>
<path d="M14 18Q23 22 31 17L29 29H17Z" fill="#E76F51" stroke="none"/>
<rect x="11" y="29" width="23" height="12" rx="3" fill="#2A9D8F"/>
<path d="M9 9H35" fill="none" strokeWidth={sw(4)}/>
<circle cx="22" cy="35" r="3" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BlenderIcon.displayName = 'BlenderIcon';

export default BlenderIcon;
