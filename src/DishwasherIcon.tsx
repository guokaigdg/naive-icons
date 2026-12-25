import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DishwasherIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="7" width="29" height="34" rx="4" fill="#FAEDCD"/>
<path d="M12 17H35" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<circle cx="31" cy="12" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M13 25V35H34V25" fill="none" strokeWidth={sw(3)}/>
<path d="M18 24V31M24 23V31M30 25V31" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

DishwasherIcon.displayName = 'DishwasherIcon';

export default DishwasherIcon;
