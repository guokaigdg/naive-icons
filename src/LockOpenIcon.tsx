import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LockOpenIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 22V16C15 4 33 4 33 15" fill="none" strokeWidth={sw(4)}/>
<rect x="9" y="19" width="30" height="22" rx="5" fill="#2A9D8F"/>
<circle cx="24" cy="28" r="4" fill="#FAEDCD" stroke="none"/>
<path d="M24 28V35" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>

    </svg>
  );
});

LockOpenIcon.displayName = 'LockOpenIcon';

export default LockOpenIcon;
