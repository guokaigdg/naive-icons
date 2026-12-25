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

<rect x="7" y="12" width="32" height="28" rx="4" fill="#FAEDCD"/>
<path d="M9 35L17 23L24 30L28 25L37 33V38H9Z" fill="#2A9D8F" stroke="none"/>
<circle cx="16" cy="19" r="4" fill="#E76F51" stroke="none"/>
<path d="M33 6Q34 13 42 15Q34 17 33 25Q32 17 24 15Q32 13 33 6Z" fill="#E9C46A"/>

    </svg>
  );
});

ImageGenerationIcon.displayName = 'ImageGenerationIcon';

export default ImageGenerationIcon;
