import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VolcanoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 16H28L42 39H6Z" fill="#E76F51"/>
<path d="M16 21L21 28L27 23L31 26L29 17H19Z" fill="#E9C46A"/>
<path d="M24 6V10M11 8L15 11M37 8L33 11" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

VolcanoIcon.displayName = 'VolcanoIcon';

export default VolcanoIcon;
