import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImageGenerationIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="26" height="26" rx="4" fill="#FAEDCD"/>
<circle cx="16" cy="17" r="3" fill="#E9C46A" stroke="none"/>
<path d="M10 31 L18 22 L24 28 L29 23 L33 31 Z" fill="#2A9D8F"/>
<path d="M37 8 V18 M32 13 H42" stroke="#E76F51" strokeWidth={sw(2.8)} fill="none"/>
<path d="M39 26 L40.5 30 L44 31.5 L40.5 33 L39 37 L37.5 33 L34 31.5 L37.5 30 Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

ImageGenerationIcon.displayName = 'ImageGenerationIcon';

export default ImageGenerationIcon;
