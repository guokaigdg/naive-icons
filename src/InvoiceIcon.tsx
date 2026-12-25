import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const InvoiceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 7H37V41L31 37L27 41L22 37L16 41L11 37Z" fill="#FAEDCD"/>
<rect x="15" y="13" width="18" height="6" rx="1" fill="#2A9D8F" stroke="none"/>
<path d="M16 25H26M16 32H24" fill="none" strokeWidth={sw(3)}/>
<circle cx="34" cy="33" r="9" fill="#E76F51"/>
<path d="M30 33H38" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

InvoiceIcon.displayName = 'InvoiceIcon';

export default InvoiceIcon;
