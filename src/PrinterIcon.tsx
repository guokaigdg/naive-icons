import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PrinterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="13" y="8" width="22" height="24" rx="2" fill="#FAEDCD"/>
<rect x="6" y="17" width="36" height="17" rx="5" fill="#264653"/>
<circle cx="35" cy="15" r="3" fill="#E9C46A" stroke="none"/>
<rect x="12" y="26" width="24" height="15" rx="1" fill="#FAEDCD"/>
<path d="M18 32H30M18 37H26" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

PrinterIcon.displayName = 'PrinterIcon';

export default PrinterIcon;
