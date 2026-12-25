import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#264653"/>
<path d="M24 24C4 17 28 0 27 17L24 24C40 10 43 39 29 30L24 24C28 45 2 33 17 26Z" fill="#2A9D8F" stroke="none"/>
<circle cx="24" cy="24" r="4.5" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

FanIcon.displayName = 'FanIcon';

export default FanIcon;
