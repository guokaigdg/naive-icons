import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WindmillIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 41L18 17H30L35 41Z" fill="#E9C46A"/>
<path d="M20 41V34Q24 28 28 34V41Z" fill="#264653"/>
<path d="M6 9L11 5L20 13L15 17ZM42 9L37 5L28 13L33 17ZM6 28L11 32L20 24L15 20ZM42 28L37 32L28 24L33 20Z" fill="#2A9D8F"/>
<circle cx="24" cy="18" r="4" fill="#E9C46A"/>

    </svg>
  );
});

WindmillIcon.displayName = 'WindmillIcon';

export default WindmillIcon;
