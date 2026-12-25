import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClipboardCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="9" width="30" height="33" rx="5" fill="#E9C46A"/>
<rect x="16" y="6" width="16" height="8" rx="3" fill="#2A9D8F"/>
<path d="M16 26L22 32L33 20" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

ClipboardCheckIcon.displayName = 'ClipboardCheckIcon';

export default ClipboardCheckIcon;
