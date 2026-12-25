import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LungsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 6V16" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M20 18Q20 10 14 15C8 20 5 31 6 37C7 43 15 37 20 35Q22 33 20 18Z" fill="#F4A6A4"/>
<path d="M28 18Q28 10 34 15C40 20 43 31 42 37C41 43 33 37 28 35Q26 33 28 18Z" fill="#F4A6A4"/>
<path d="M24 16L13 27M24 16L35 27" fill="none" stroke="#264653" strokeWidth={sw(3)}/>

    </svg>
  );
});

LungsIcon.displayName = 'LungsIcon';

export default LungsIcon;
