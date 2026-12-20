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

<path d="M8 28 C8 19 15 14 25 14 C34 14 40 20 40 28 C40 36 34 40 25 40 C15 40 8 36 8 28 Z" fill="#F4A6A4"/>
<path d="M28 15 C27 9 34 8 35 15 C33 16 30 16 28 15 Z" fill="#F4A6A4"/>
<ellipse cx="39" cy="28" rx="4" ry="5" fill="#F4A6A4"/>
<circle cx="40" cy="26" r="1" fill="#264653" stroke="none"/>
<circle cx="40" cy="30" r="1" fill="#264653" stroke="none"/>
<rect x="19" y="13" width="10" height="2.5" rx="1.25" fill="#264653" stroke="none"/>
<circle cx="24" cy="9" r="3" fill="#E9C46A"/>
<circle cx="33" cy="24" r="1.4" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

PiggyBankIcon.displayName = 'PiggyBankIcon';

export default PiggyBankIcon;
