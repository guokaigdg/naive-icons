import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ImageOffIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="9" width="36" height="30" rx="5" fill="#FAEDCD"/>
<path d="M7 33L17 20L26 30L32 25L41 36L38 39H10Z" fill="#588157"/>
<circle cx="31" cy="18" r="4" fill="#E76F51" stroke="none"/>
<path d="M8 39L40 9" fill="none" stroke="#FAEDCD" strokeWidth={sw(6)}/>
<path d="M8 39L40 9" fill="none" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

ImageOffIcon.displayName = 'ImageOffIcon';

export default ImageOffIcon;
