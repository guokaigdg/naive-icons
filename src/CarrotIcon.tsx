import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CarrotIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 20 C18 16 15 10 18 6 Q19.5 4.5 21.5 7 C23 11 24 15 24 20 Z" fill="#588157"/>
<path d="M24 20 C21.8 13 21.8 8 24 5 Q26.2 8 26.2 13 C26.2 17 25.8 19 24 20 Z" fill="#588157"/>
<path d="M24 20 C30 16 33 10 30 6 Q28.5 4.5 26.5 7 C25 11 24 15 24 20 Z" fill="#588157"/>
<path d="M16 20 C16 17 32 17 32 20 C30 29 26 35 24 38 C22 35 18 29 16 20 Z" fill="#E76F51"/>
<path d="M19.5 25 Q24 27 28.5 25" strokeWidth={sw(2.5)} fill="none"/>
<path d="M21 30.5 Q24 32.5 27 30.5" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

CarrotIcon.displayName = 'CarrotIcon';

export default CarrotIcon;
