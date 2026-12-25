import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CameraIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 19Q6 14 11 14H16L20 9H29L33 14H38Q42 14 42 19V35Q42 39 38 39H10Q6 39 6 35Z" fill="#264653"/>
<circle cx="24" cy="26" r="10" fill="#FAEDCD"/>
<circle cx="24" cy="26" r="5" fill="#2A9D8F"/>
<circle cx="36" cy="19" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

CameraIcon.displayName = 'CameraIcon';

export default CameraIcon;
