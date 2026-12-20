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

<rect x="7" y="14" width="12" height="18" rx="3" fill="#264653"/>
<rect x="29" y="14" width="12" height="18" rx="3" fill="#E76F51"/>
<path d="M19 20 H29 M25 16 L29 20 L25 24" stroke="#2A9D8F" strokeWidth={sw(2.8)} fill="none"/>
<path d="M29 28 H19 M23 24 L19 28 L23 32" stroke="#E9C46A" strokeWidth={sw(2.8)} fill="none"/>

    </svg>
  );
});

HttpRequestIcon.displayName = 'HttpRequestIcon';

export default HttpRequestIcon;
