import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 24L9 10L19 16Q24 14 29 16L39 9L38 25C43 29 36 39 24 39C12 39 5 29 10 24Z" fill="#E9C46A"/>
<circle cx="18" cy="25" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="25" r="2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="30" rx="3" ry="2" fill="#2A2A2A" stroke="none"/>
<path d="M6 28L13 29M6 34L13 32M42 28L35 29M42 34L35 32" fill="none" strokeWidth={sw(2)}/>

    </svg>
  );
});

CatIcon.displayName = 'CatIcon';

export default CatIcon;
