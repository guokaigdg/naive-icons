import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 39L11 15Q12 9 16 9H19L17 33M33 40L35 16Q35 11 39 11L41 34" fill="none" strokeWidth={sw(3.2)}/>
<path d="M11 16L35 18M9 25L34 27" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M13 9H19M35 11H40" fill="none" stroke="#E76F51" strokeWidth={sw(5)}/>
<path d="M5 39H9M31 40H35M15 33H19M39 34H43" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

WalkerIcon.displayName = 'WalkerIcon';

export default WalkerIcon;
