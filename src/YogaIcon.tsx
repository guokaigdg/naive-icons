import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YogaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 21L26 8Q34 12 42 25L21 40L9 33Z" fill="#2A9D8F"/>
<path d="M8 19L26 7Q33 3 37 11Q40 17 35 22L18 34C10 40 2 25 8 19Z" fill="#E76F51"/>
<path d="M8 19Q16 15 20 25C25 36 14 40 9 32Q4 25 8 19Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M11 26C11 22 17 24 16 30" fill="none" stroke="#E76F51" strokeWidth={sw(2.6)}/>
<path d="M23 16L29 12" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

YogaIcon.displayName = 'YogaIcon';

export default YogaIcon;
