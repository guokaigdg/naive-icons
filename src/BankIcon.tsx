import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BankIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 18H38V37H10Z" fill="#FAEDCD"/>
<path d="M6 18L24 6L42 18Z" fill="#2A9D8F"/>
<path d="M7 39H41M17 23V34M25 23V34M33 23V34" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<circle cx="24" cy="13" r="3" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

BankIcon.displayName = 'BankIcon';

export default BankIcon;
