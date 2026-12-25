import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LighthouseIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 41L18 19H30L35 41Z" fill="#FAEDCD"/>
<path d="M17 24H30L32 32H15Z" fill="#E76F51" stroke="none"/>
<rect x="15" y="11" width="18" height="9" rx="2" fill="#E9C46A"/>
<path d="M11 12L24 5L37 12Z" fill="#264653"/>
<path d="M11 39H37" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

LighthouseIcon.displayName = 'LighthouseIcon';

export default LighthouseIcon;
