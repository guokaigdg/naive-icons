import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BugIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 14L12 7M31 14L36 7M7 18L13 23M6 30H13M41 30H35M41 18L35 23" fill="none" strokeWidth={sw(3)}/>
<circle cx="24" cy="15" r="8" fill="#264653"/>
<ellipse cx="24" cy="29" rx="12" ry="11" fill="#588157"/>
<path d="M24 18V40" fill="none" strokeWidth={sw(3)}/>
<circle cx="18" cy="28" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="30" cy="28" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

BugIcon.displayName = 'BugIcon';

export default BugIcon;
