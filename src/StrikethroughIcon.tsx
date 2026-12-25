import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StrikethroughIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 20C21 15 22 22 21 27V35M21 26C4 23 5 42 21 33" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M28 10V35M28 24C44 9 44 44 28 33" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M6 27L42 23" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

StrikethroughIcon.displayName = 'StrikethroughIcon';

export default StrikethroughIcon;
