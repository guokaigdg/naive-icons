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

<rect x="8" y="14" width="32" height="27" rx="2" fill="#FAEDCD"/>
<rect x="12" y="17" width="24" height="16" fill="#E9C46A"/>
<rect x="15" y="20" width="18" height="10" fill="#264653" stroke="none"/>
<circle cx="20" cy="24" r="2.1" fill="#E9C46A" stroke="none"/>
<path d="M15 30 C 18.5 25.5 22.5 25.5 25.5 29.5 L33 30 Z" fill="#2A9D8F" stroke="none"/>
<rect x="20" y="34" width="8" height="7" fill="#E76F51"/>

    </svg>
  );
});

GalleryIcon.displayName = 'GalleryIcon';

export default GalleryIcon;
