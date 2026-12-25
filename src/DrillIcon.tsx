import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DrillIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 10H30V26H22L24 40H11L13 26H7Z" fill="#E76F51"/>
<rect x="29" y="13" width="6" height="9" rx="1" fill="#264653"/>
<path d="M35 17H42M22 27V31" fill="none" strokeWidth={sw(4)}/>
<path d="M13 16H20" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

DrillIcon.displayName = 'DrillIcon';

export default DrillIcon;
