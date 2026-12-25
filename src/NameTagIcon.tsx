import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NameTagIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="12" width="34" height="24" rx="5" fill="#E9C46A"/>
<rect x="8" y="14" width="30" height="6" rx="1" fill="#264653" stroke="none"/>
<circle cx="15" cy="27" r="3" fill="#2A2A2A" stroke="none"/>
<path d="M22 27H33" fill="none" strokeWidth={sw(3)}/>
<path d="M24 7V15" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

NameTagIcon.displayName = 'NameTagIcon';

export default NameTagIcon;
