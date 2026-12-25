import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PopcornIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 23C3 21 5 12 12 12Q14 4 23 9Q32 3 35 13C43 11 45 23 37 24Z" fill="#FAEDCD"/>
<path d="M8 21H40L35 41H13Z" fill="#E76F51"/>
<path d="M14 23H19L21 39H17Z" fill="#FAEDCD" stroke="none"/>
<path d="M28 23H34L31 39H27Z" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="15" r="3" fill="#E9C46A" stroke="none"/>
<circle cx="29" cy="14" r="3" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

PopcornIcon.displayName = 'PopcornIcon';

export default PopcornIcon;
