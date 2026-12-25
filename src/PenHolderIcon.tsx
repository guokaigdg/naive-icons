import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PenHolderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 10L18 27" fill="none" stroke="#E9C46A" strokeWidth={sw(6)}/>
<path d="M23 7V26" fill="none" stroke="#2A9D8F" strokeWidth={sw(6)}/>
<path d="M37 12L30 27" fill="none" stroke="#E76F51" strokeWidth={sw(6)}/>
<path d="M9 21H39L35 41H13Z" fill="#FAEDCD"/>
<circle cx="24" cy="31" r="5" fill="#264653" stroke="none"/>

    </svg>
  );
});

PenHolderIcon.displayName = 'PenHolderIcon';

export default PenHolderIcon;
