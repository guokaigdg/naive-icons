import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WarehouseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 19L24 7L41 19V40H7Z" fill="#FAEDCD"/>
<rect x="13" y="23" width="21" height="17" rx="1" fill="#8B5E3C"/>
<path d="M14 29H33M14 35H33" fill="none" strokeWidth={sw(3)}/>
<path d="M6 19L24 6L42 19" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

WarehouseIcon.displayName = 'WarehouseIcon';

export default WarehouseIcon;
