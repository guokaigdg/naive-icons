import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LayersIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 23L24 13L42 23L24 33Z" fill="#E9C46A"/>
<path d="M6 14L24 6L42 14L24 23Z" fill="#2A9D8F"/>
<path d="M7 32L24 41L41 32" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

LayersIcon.displayName = 'LayersIcon';

export default LayersIcon;
