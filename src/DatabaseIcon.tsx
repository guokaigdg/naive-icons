import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DatabaseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 14H40V34Q24 46 8 34Z" fill="#2A9D8F"/>
<ellipse cx="24" cy="14" rx="16" ry="7" fill="#E9C46A"/>
<path d="M8 23Q24 35 40 23" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

DatabaseIcon.displayName = 'DatabaseIcon';

export default DatabaseIcon;
