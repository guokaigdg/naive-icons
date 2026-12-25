import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StarfishIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7L29 18L42 19L33 28L35 40L24 34L13 40L16 28L6 19L19 18Z" fill="#E76F51"/>
<circle cx="24" cy="24" r="3" fill="#E9C46A" stroke="none"/>
<circle cx="24" cy="16" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="16" cy="22" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="32" cy="22" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="20" cy="32" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="28" cy="32" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

StarfishIcon.displayName = 'StarfishIcon';

export default StarfishIcon;
