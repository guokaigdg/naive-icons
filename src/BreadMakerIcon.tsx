import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BreadMakerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="32" height="31" rx="8" fill="#E9C46A"/>
<rect x="13" y="14" width="22" height="13" rx="4" fill="#264653"/>
<path d="M17 23Q14 14 24 18Q34 14 31 23Z" fill="#FAEDCD" stroke="none"/>
<path d="M19 33H27" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
<circle cx="32" cy="33" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

BreadMakerIcon.displayName = 'BreadMakerIcon';

export default BreadMakerIcon;
