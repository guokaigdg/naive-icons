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

<path d="M17 15V9H31V15" fill="none" strokeWidth={sw(4)}/>
<rect x="7" y="14" width="33" height="25" rx="5" fill="#8B5E3C"/>
<path d="M8 22Q24 29 39 22" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<rect x="21" y="24" width="7" height="6" rx="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

BriefcaseIcon.displayName = 'BriefcaseIcon';

export default BriefcaseIcon;
