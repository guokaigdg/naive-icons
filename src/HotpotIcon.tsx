import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HotpotIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 20 H41 C41 31 34 39 24 39 C14 39 7 31 7 20 Z" fill="#E76F51"/>
<path d="M7 20 H41" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2)}/>
<path d="M13 8 C11 11 14 13 12 16" strokeWidth={sw(2.5)} fill="none"/>
<path d="M24 7 C22 10 25 12 23 15" strokeWidth={sw(2.5)} fill="none"/>
<path d="M35 8 C33 11 36 13 34 16" strokeWidth={sw(2.5)} fill="none"/>
<path d="M5 25 H8" strokeWidth={sw(3)} fill="none"/>
<path d="M40 25 H43" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

HotpotIcon.displayName = 'HotpotIcon';

export default HotpotIcon;
