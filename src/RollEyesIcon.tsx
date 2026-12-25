import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RollEyesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<circle cx="17" cy="19" r="6" fill="#FFFFFF" stroke="none"/>
<circle cx="31" cy="19" r="6" fill="#FFFFFF" stroke="none"/>
<circle cx="16" cy="16" r="3" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="16" r="3" fill="#2A2A2A" stroke="none"/>
<path d="M20 31H29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

RollEyesIcon.displayName = 'RollEyesIcon';

export default RollEyesIcon;
