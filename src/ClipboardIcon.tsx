import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClipboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="33" height="33" rx="4" fill="#E9C46A"/>
<rect x="16" y="6" width="16" height="9" rx="4" fill="#2A9D8F"/>
<path d="M15 22H33M15 29H33M15 35H25" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

ClipboardIcon.displayName = 'ClipboardIcon';

export default ClipboardIcon;
