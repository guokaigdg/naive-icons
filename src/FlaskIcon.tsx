import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlaskIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 6 L30 6 L30 14 L38 36 C 39 40 36 42 32 42 L16 42 C 12 42 9 40 10 36 L18 14 Z" fill="#FAEDCD"/>
<path d="M13 30 L35 30 L38 36 C 39 40 36 42 32 42 L16 42 C 12 42 9 40 10 36 Z" fill="#2A9D8F" stroke="none"/>
<circle cx="20" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="27" cy="38" r="1.5" fill="#FAEDCD" stroke="none"/>
<path d="M20 10 L28 10" stroke="#8B5E3C" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

FlaskIcon.displayName = 'FlaskIcon';

export default FlaskIcon;
