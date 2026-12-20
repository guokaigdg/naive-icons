import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PineTreeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7 L33 19 L29 19 L37 30 L30 30 L30 38 L18 38 L18 30 L11 30 L19 19 L15 19 Z" fill="#588157"/>
<rect x="21" y="38" width="6" height="5" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

PineTreeIcon.displayName = 'PineTreeIcon';

export default PineTreeIcon;
