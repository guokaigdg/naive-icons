import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HttpRequestIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="12" width="9" height="25" rx="2.5" fill="#264653" strokeWidth={sw(3)}/>
<rect x="33" y="12" width="9" height="25" rx="2.5" fill="#E76F51" strokeWidth={sw(3)}/>
<path d="M18 17H30M25 12L30 17L25 22" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.2)}/>
<path d="M30 32H18M23 27L18 32L23 37" fill="none" stroke="#8B5E3C" strokeWidth={sw(3.2)}/>

    </svg>
  );
});

HttpRequestIcon.displayName = 'HttpRequestIcon';

export default HttpRequestIcon;
