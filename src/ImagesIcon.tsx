import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImagesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="15" width="32" height="26" rx="5" fill="#2A9D8F"/>
<rect x="12" y="6" width="30" height="28" rx="4" fill="#FAEDCD"/>
<path d="M14 29L22 20L30 27L34 22L40 32Z" fill="#2A9D8F" stroke="none"/>
<circle cx="33" cy="14" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

ImagesIcon.displayName = 'ImagesIcon';

export default ImagesIcon;
