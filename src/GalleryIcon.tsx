import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GalleryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="7" width="34" height="34" rx="2" fill="#8B5E3C"/>
<rect x="11" y="11" width="26" height="26" rx="1" fill="#FAEDCD" stroke="none"/>
<circle cx="18" cy="18" r="4" fill="#E9C46A" stroke="none"/>
<path d="M11 36L22 22L27 27L32 21L37 26V37H11Z" fill="#588157" stroke="none"/>

    </svg>
  );
});

GalleryIcon.displayName = 'GalleryIcon';

export default GalleryIcon;
