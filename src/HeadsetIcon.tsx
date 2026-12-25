import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeadsetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 28V22C9 2 39 2 39 22V30Q39 40 28 40" fill="none" strokeWidth={sw(4)}/>
<rect x="6" y="20" width="9" height="14" rx="4.5" fill="#2A9D8F"/>
<rect x="33" y="20" width="9" height="14" rx="4.5" fill="#2A9D8F"/>
<rect x="19" y="36" width="11" height="7" rx="3.5" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

HeadsetIcon.displayName = 'HeadsetIcon';

export default HeadsetIcon;
