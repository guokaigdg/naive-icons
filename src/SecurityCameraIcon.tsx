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

<path d="M9 10 H17" stroke="#264653" strokeWidth={sw(3.5)} fill="none"/>
<path d="M13 10 V16" stroke="#264653" strokeWidth={sw(3.5)} fill="none"/>
<rect x="13" y="17" width="26" height="12" rx="5" fill="#264653" transform="rotate(12 26 23)"/>
<circle cx="36" cy="26" r="5.5" fill="#E9C46A"/>
<circle cx="36" cy="26" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="36" cy="26" r="1.3" fill="#264653" stroke="none"/>
<circle cx="19" cy="21" r="1.1" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

SecurityCameraIcon.displayName = 'SecurityCameraIcon';

export default SecurityCameraIcon;
