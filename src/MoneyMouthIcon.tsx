import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoneyMouthIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="15" fill="#E9C46A"/>
<path d="M17 15 C14 15 14 19 17 19 C20 19 20 22 17 22 M17 13 V24" stroke="#264653" strokeWidth={sw(1.5)} fill="none"/>
<path d="M31 15 C28 15 28 19 31 19 C34 19 34 22 31 22 M31 13 V24" stroke="#264653" strokeWidth={sw(1.5)} fill="none"/>
<rect x="16" y="29" width="16" height="7" rx="1" fill="#2A9D8F"/>
<circle cx="24" cy="32.5" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MoneyMouthIcon.displayName = 'MoneyMouthIcon';

export default MoneyMouthIcon;
