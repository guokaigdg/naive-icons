import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SecurityCameraIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 8H26M18 8V19" fill="none" strokeWidth={sw(4)}/>
<g transform="rotate(22 24 21)">
<path d="M9 17H39V32H17Q9 32 9 24Z" fill="#264653"/>
<ellipse cx="38" cy="24" rx="5.5" ry="8" fill="#2A9D8F" strokeWidth={sw(3)}/>
<ellipse cx="38" cy="24" rx="2.3" ry="4" fill="#FAEDCD" stroke="none"/>
<path d="M6 14H41V18L12 20Z" fill="#E76F51" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

SecurityCameraIcon.displayName = 'SecurityCameraIcon';

export default SecurityCameraIcon;
