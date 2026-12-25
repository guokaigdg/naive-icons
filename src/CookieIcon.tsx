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

<circle cx="28" cy="20" r="14" fill="#8B5E3C"/>
<circle cx="20" cy="27" r="14" fill="#E9C46A"/>
<circle cx="14" cy="23" r="3" fill="#8B5E3C" stroke="none"/>
<circle cx="25" cy="20" r="3" fill="#8B5E3C" stroke="none"/>
<circle cx="27" cy="31" r="3" fill="#8B5E3C" stroke="none"/>
<circle cx="17" cy="34" r="3" fill="#8B5E3C" stroke="none"/>
<circle cx="20" cy="27" r="2" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

CookieIcon.displayName = 'CookieIcon';

export default CookieIcon;
