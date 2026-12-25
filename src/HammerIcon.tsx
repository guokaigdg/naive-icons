import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HammerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 16H27L29 39Q24 44 17 40Z" fill="#8B5E3C"/>
<path d="M6 8H15V11H19V8Q39 6 42 23Q35 16 28 19H18V16H15V20H6Z" fill="#264653"/>
<path d="M21 27L20 35" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

HammerIcon.displayName = 'HammerIcon';

export default HammerIcon;
