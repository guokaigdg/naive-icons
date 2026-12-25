import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CashRegisterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 21V7L14 9L17 6L21 9V21Z" fill="#FAEDCD"/>
<rect x="26" y="8" width="12" height="12" rx="2" fill="#264653"/>
<rect x="29" y="11" width="6" height="4" rx="1" fill="#E9C46A" stroke="none"/>
<path d="M6 31L10 18H38L42 31Z" fill="#2A9D8F"/>
<circle cx="15" cy="25" r="2.2" fill="#FAEDCD" stroke="none"/>
<circle cx="23" cy="25" r="2.2" fill="#FAEDCD" stroke="none"/>
<circle cx="31" cy="25" r="2.2" fill="#FAEDCD" stroke="none"/>
<rect x="6" y="31" width="36" height="10" rx="2" fill="#FAEDCD"/>
<path d="M20 36H28" fill="none" strokeWidth={sw(2.8)}/>

    </svg>
  );
});

CashRegisterIcon.displayName = 'CashRegisterIcon';

export default CashRegisterIcon;
