import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OwlIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 10L24 15L39 10L38 29Q37 39 24 39Q10 39 10 29Z" fill="#264653"/>
<circle cx="17" cy="23" r="7" fill="#E9C46A" stroke="none"/>
<circle cx="31" cy="23" r="7" fill="#E9C46A" stroke="none"/>
<circle cx="17" cy="23" r="3" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="23" r="3" fill="#2A2A2A" stroke="none"/>
<path d="M24 34L20 29H28Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

OwlIcon.displayName = 'OwlIcon';

export default OwlIcon;
