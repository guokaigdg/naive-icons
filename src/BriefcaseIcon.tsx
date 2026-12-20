import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BriefcaseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="16" width="36" height="24" rx="4" fill="#264653"/>
<path d="M18 16 L18 12 A 3 3 0 0 1 21 9 L27 9 A 3 3 0 0 1 30 12 L30 16" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)}/>
<rect x="19" y="24" width="10" height="7" rx="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

BriefcaseIcon.displayName = 'BriefcaseIcon';

export default BriefcaseIcon;
