import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToolboxIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 9H32V16M16 15V9" fill="none" strokeWidth={sw(4)}/>
<rect x="7" y="15" width="34" height="25" rx="4" fill="#E76F51"/>
<path d="M7 26H41" fill="none" strokeWidth={sw(3)}/>
<rect x="19" y="22" width="11" height="9" rx="2" fill="#E9C46A"/>

    </svg>
  );
});

ToolboxIcon.displayName = 'ToolboxIcon';

export default ToolboxIcon;
