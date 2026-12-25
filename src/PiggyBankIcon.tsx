import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PiggyBankIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="21" cy="10" r="5" fill="#E9C46A" strokeWidth={sw(2.6)}/>
<path d="M9 26Q11 15 28 18L35 14V22L41 25V32L35 34L33 41H27L25 37H18L16 41H10V34Q8 30 9 26Z" fill="#F4A6A4"/>
<path d="M9 28Q5 29 5 24Q5 20 8 22M17 22H25" fill="none" strokeWidth={sw(2.7)}/>
<circle cx="31" cy="26" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M37 27H40V30H37Z" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

PiggyBankIcon.displayName = 'PiggyBankIcon';

export default PiggyBankIcon;
