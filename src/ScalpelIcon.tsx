import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScalpelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-42 24 24)">
<path d="M20 6Q20 2 24 2Q28 2 28 6V23L25 28H20Z" fill="#264653"/>
<path d="M20 27H25L31 33Q31 44 20 46Z" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M23 9H25M23 14H25" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<path d="M24 29L27 33" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

ScalpelIcon.displayName = 'ScalpelIcon';

export default ScalpelIcon;
