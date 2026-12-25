import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StarEyesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M16 12L18 17H23L19 21L20 26L16 23L11 26L12 21L9 17H14M32 12L34 17H39L35 21L36 26L32 23L27 26L28 21L25 17H30Z" fill="#264653" stroke="none"/>
<path d="M18 29Q24 38 30 29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

StarEyesIcon.displayName = 'StarEyesIcon';

export default StarEyesIcon;
