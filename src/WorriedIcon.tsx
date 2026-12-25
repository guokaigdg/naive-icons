import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WorriedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M13 17L19 13M29 13L35 17M17 32L21 29L26 32L30 30" fill="none" strokeWidth={sw(3)}/>
<ellipse cx="17" cy="22" rx="2" ry="3" fill="#2A2A2A" stroke="none"/>
<ellipse cx="31" cy="22" rx="2" ry="3" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

WorriedIcon.displayName = 'WorriedIcon';

export default WorriedIcon;
