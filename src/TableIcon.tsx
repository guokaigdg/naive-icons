import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TableIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="10" width="36" height="28" rx="4" fill="#FAEDCD"/>
<path d="M6 20 L42 20" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>
<path d="M18 20 L18 38" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>
<rect x="8.5" y="12.5" width="7" height="5" rx="1" fill="#E76F51" stroke="none"/>
<rect x="20.5" y="23" width="18" height="4" rx="1" fill="#2A9D8F" stroke="none"/>
<rect x="20.5" y="30" width="12" height="4" rx="1" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

TableIcon.displayName = 'TableIcon';

export default TableIcon;
