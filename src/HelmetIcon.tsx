import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelmetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 26Q7 8 24 8Q41 8 41 26H28L22 38H13Z" fill="#E9C46A"/>
<path d="M19 18H40V25H25L21 31H16Z" fill="#264653"/>
<path d="M28 33L38 37V26" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

HelmetIcon.displayName = 'HelmetIcon';

export default HelmetIcon;
