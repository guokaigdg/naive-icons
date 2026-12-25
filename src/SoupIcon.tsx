import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SoupIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 23H42Q41 34 31 37L30 40H18L17 37Q7 34 6 23Z" fill="#2A9D8F"/>
<path d="M6 23C6 15 42 15 42 23C42 31 6 31 6 23Z" fill="#E9C46A"/>
<path d="M17 13C12 9 20 9 17 6M28 13C23 9 31 9 28 6" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M15 23H19M27 22H31" fill="none" stroke="#E76F51" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

SoupIcon.displayName = 'SoupIcon';

export default SoupIcon;
