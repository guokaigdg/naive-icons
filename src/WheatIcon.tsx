import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="21" y="14" width="6" height="28" rx="3" fill="#588157"/>
<path d="M23 34 C 18 31 13 31.5 10 34.5 C 14 37.5 19.5 37 23 35 Z" fill="#588157"/>
<path d="M25 27 C 30 24 35 24.5 38 27.5 C 34 30.5 28.5 30 25 28 Z" fill="#2A9D8F"/>
<ellipse cx="24" cy="8.5" rx="3.4" ry="4.6" fill="#E9C46A" stroke="none"/>
<ellipse cx="19.6" cy="13.5" rx="3.4" ry="2.2" transform="rotate(32 19.6 13.5)" fill="#E9C46A" stroke="none"/>
<ellipse cx="28.4" cy="13.5" rx="3.4" ry="2.2" transform="rotate(-32 28.4 13.5)" fill="#E9C46A" stroke="none"/>
<ellipse cx="19.6" cy="19.5" rx="3.4" ry="2.2" transform="rotate(32 19.6 19.5)" fill="#E9C46A" stroke="none"/>
<ellipse cx="28.4" cy="19.5" rx="3.4" ry="2.2" transform="rotate(-32 28.4 19.5)" fill="#E9C46A" stroke="none"/>
<ellipse cx="20.2" cy="25.5" rx="3.2" ry="2.1" transform="rotate(32 20.2 25.5)" fill="#E9C46A" stroke="none"/>
<ellipse cx="27.8" cy="25.5" rx="3.2" ry="2.1" transform="rotate(-32 27.8 25.5)" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

WheatIcon.displayName = 'WheatIcon';

export default WheatIcon;
