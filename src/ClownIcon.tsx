import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClownIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 14C5 12 3 20 7 24Q0 33 13 36H35Q48 33 41 24C45 20 43 12 35 14Z" fill="#E76F51" stroke="none"/>
<path d="M10 26C10 5 38 5 38 26C38 46 10 46 10 26Z" fill="#FAEDCD"/>
<rect x="15" y="6" width="14" height="8" rx="3" fill="#2A9D8F" strokeWidth={sw(3)} transform="rotate(-12 22 10)"/>
<path d="M12 16L33 12" fill="none" strokeWidth={sw(3)}/>
<circle cx="18" cy="22" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="22" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="27" r="4.5" fill="#E76F51" stroke="none"/>
<path d="M18 33Q24 38 30 33" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

ClownIcon.displayName = 'ClownIcon';

export default ClownIcon;
