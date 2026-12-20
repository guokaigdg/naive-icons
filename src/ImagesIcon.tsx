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

<rect x="15" y="6" width="27" height="21" rx="3" fill="#E9C46A"/>
<rect x="6" y="15" width="29" height="27" rx="3" fill="#FAEDCD"/>
<circle cx="13" cy="22" r="2.4" fill="#E76F51" stroke="none"/>
<path d="M9 38 L17 28 L23 34 L29 26 L35 33" stroke="#2A9D8F" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

ImagesIcon.displayName = 'ImagesIcon';

export default ImagesIcon;
