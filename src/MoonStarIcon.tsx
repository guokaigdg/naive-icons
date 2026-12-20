import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoonStarIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 9 C 15.5 10.6 10.5 17 11.8 24.5 C 13 31 18.5 35.5 24.5 36 C 18.5 32 15.5 26 17.5 20.5 C 19 16 21.5 12 24 9 Z" fill="#FAEDCD"/>
<path d="M34 7 L35.76 11.57 L40.66 11.84 L36.85 14.93 L38.11 19.66 L34 17 L29.89 19.66 L31.15 14.93 L27.34 11.84 L32.24 11.57 Z" fill="#E9C46A"/>

    </svg>
  );
});

MoonStarIcon.displayName = 'MoonStarIcon';

export default MoonStarIcon;
