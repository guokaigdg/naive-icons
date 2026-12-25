import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VrHeadsetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-12 24 24)">
<path d="M10 22C10 3 33 3 37 18" fill="none" strokeWidth={sw(4)}/>
<path d="M7 20L13 13L35 15Q41 16 42 24V30Q41 36 34 37L12 32Z" fill="#E76F51"/>
<path d="M6 22Q6 17 12 17L31 21Q35 22 35 27V34Q35 40 29 39L24 37Q20 28 15 34L10 33Q6 32 6 28Z" fill="#FAEDCD"/>
<rect x="10" y="23" width="4" height="5" rx="2" fill="#264653" stroke="none"/>
<rect x="26" y="26" width="4" height="6" rx="2" fill="#264653" stroke="none"/>
</g>

    </svg>
  );
});

VrHeadsetIcon.displayName = 'VrHeadsetIcon';

export default VrHeadsetIcon;
