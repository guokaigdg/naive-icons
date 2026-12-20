import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 12l-2.5 28M35 12l2.5 28" stroke="#264653" strokeWidth={sw(3.4)}/>
<path d="M13 12h22" stroke="#264653" strokeWidth={sw(3.4)}/>
<path d="M11.5 26h25" stroke="#264653" strokeWidth={sw(3.2)}/>
<rect x="8.5" y="10" width="9" height="6" rx="3" fill="#E76F51"/>
<rect x="30.5" y="10" width="9" height="6" rx="3" fill="#E76F51"/>

    </svg>
  );
});

WalkerIcon.displayName = 'WalkerIcon';

export default WalkerIcon;
