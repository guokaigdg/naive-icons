import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UniversityIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="25" width="28" height="16" rx="1" fill="#264653"/>
<path d="M16 29V37M24 29V37M32 29V37" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M6 15L24 7L42 15L24 24Z" fill="#2A9D8F"/>
<path d="M40 15V25" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>

    </svg>
  );
});

UniversityIcon.displayName = 'UniversityIcon';

export default UniversityIcon;
