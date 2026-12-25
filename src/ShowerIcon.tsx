import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShowerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 40V15C10 3 28 3 28 15" fill="none" strokeWidth={sw(4)}/>
<path d="M17 24Q18 14 28 14Q38 14 39 24Z" fill="#2A9D8F"/>
<rect x="15" y="22.5" width="26" height="3.5" rx="1.75" fill="#2A2A2A" stroke="none"/>
<path d="M20 29Q26 37 20 37Q14 37 20 29M28 33Q34 42 28 42Q22 42 28 33M36 29Q42 37 36 37Q30 37 36 29Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

ShowerIcon.displayName = 'ShowerIcon';

export default ShowerIcon;
