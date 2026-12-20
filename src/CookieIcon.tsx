import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CookieIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M 24.00 9.40 Q 27.63 11.62 31.89 11.72 Q 33.75 15.55 37.28 17.93 Q 36.77 22.16 38.45 26.08 Q 35.73 29.36 35.03 33.56 Q 30.97 34.85 28.11 38.01 Q 24.00 36.90 19.89 38.01 Q 17.03 34.85 12.97 33.56 Q 12.27 29.36 9.55 26.08 Q 11.23 22.16 10.72 17.93 Q 14.25 15.55 16.11 11.72 Q 20.37 11.62 24.00 9.40 Z" fill="#E9C46A"/>
<circle cx="19" cy="18.5" r="2.8" fill="#8B5E3C" stroke="none"/>
<circle cx="30" cy="20.5" r="2.3" fill="#8B5E3C" stroke="none"/>
<circle cx="21.5" cy="29.5" r="3" fill="#8B5E3C" stroke="none"/>
<circle cx="30.5" cy="31" r="2.1" fill="#8B5E3C" stroke="none"/>
<circle cx="15" cy="27.5" r="1.9" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

CookieIcon.displayName = 'CookieIcon';

export default CookieIcon;
