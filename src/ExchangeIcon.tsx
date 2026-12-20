import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ExchangeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="8" width="20" height="12" rx="2" fill="#588157"/>
<circle cx="16" cy="14" r="3.5" fill="#E9C46A" stroke="none"/>
<rect x="22" y="28" width="20" height="12" rx="2" fill="#E76F51"/>
<circle cx="32" cy="34" r="3.5" fill="#E9C46A" stroke="none"/>
<path d="M19 22 L29 26" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<path d="M19 22 L23 21 M19 22 L20 26" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>
<path d="M29 26 L25 27 M29 26 L28 22" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

ExchangeIcon.displayName = 'ExchangeIcon';

export default ExchangeIcon;
