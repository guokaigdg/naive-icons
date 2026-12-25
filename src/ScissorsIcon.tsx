import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScissorsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="36" r="6" fill="#E9C46A"/>
<circle cx="35" cy="36" r="6" fill="#E76F51"/>
<path d="M11 9L31 31M37 9L17 31" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="23" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

ScissorsIcon.displayName = 'ScissorsIcon';

export default ScissorsIcon;
