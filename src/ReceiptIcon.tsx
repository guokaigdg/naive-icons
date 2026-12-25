import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ReceiptIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M17 15H30M17 22H30" fill="none" strokeWidth={sw(3)}/>
<path d="M17 29H25" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

ReceiptIcon.displayName = 'ReceiptIcon';

export default ReceiptIcon;
