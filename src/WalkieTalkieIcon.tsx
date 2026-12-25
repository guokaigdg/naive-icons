import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkieTalkieIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 7V18M27 13V18" fill="none" strokeWidth={sw(5)}/>
<rect x="11" y="16" width="26" height="26" rx="5" fill="#E9C46A"/>
<rect x="16" y="21" width="16" height="9" rx="2" fill="#264653" stroke="none"/>
<path d="M20 35H28" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

WalkieTalkieIcon.displayName = 'WalkieTalkieIcon';

export default WalkieTalkieIcon;
