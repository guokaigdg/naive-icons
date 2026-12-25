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

<path d="M10 20H5V28H10M38 20H43V28H38" fill="none" strokeWidth={sw(3.5)}/>
<path d="M9 21C9 7 39 7 39 21V29C38 42 10 42 9 29Z" fill="#E76F51"/>
<ellipse cx="24" cy="21" rx="15" ry="10" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M24 12C37 19 10 23 24 30C43 30 42 13 24 12Z" fill="#E76F51" stroke="none"/>
<path d="M24 11C38 19 10 23 24 31" fill="none" strokeWidth={sw(2.5)}/>
<circle cx="32" cy="21" r="2.6" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="21" r="2.8" fill="#588157" stroke="none"/>

    </svg>
  );
});

HotpotIcon.displayName = 'HotpotIcon';

export default HotpotIcon;
