import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GlucoseMeterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="10" width="26" height="30" rx="4" fill="#264653"/>
<rect x="20" y="5" width="6" height="6" rx="1" fill="#E9C46A"/>
<rect x="13" y="14" width="18" height="10" rx="1.5" fill="#FAEDCD"/>
<path d="M17 19.5 L20 17 L23 20.5 L27 16.5" stroke="#2A9D8F" strokeWidth={sw(2)} fill="none"/>
<circle cx="17" cy="33" r="2" fill="#FAEDCD" stroke="none"/>
<path d="M29.5 30.5 C 31.6 33 31.6 34.2 29.5 35.6 C 27.4 34.2 27.4 33 29.5 30.5 Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

GlucoseMeterIcon.displayName = 'GlucoseMeterIcon';

export default GlucoseMeterIcon;
