import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SanitizerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 10Q11 7 15 7H30M24 8V17" fill="none" strokeWidth={sw(4)}/>
<path d="M18 13H30V18Q38 19 38 26V37Q38 42 33 42H15Q10 42 10 37V26Q10 19 18 18Z" fill="#2A9D8F"/>
<rect x="15" y="22" width="18" height="16" rx="4" fill="#FAEDCD" stroke="none"/>
<path d="M24 26V34M20 30H28" fill="none" stroke="#E76F51" strokeWidth={sw(3.6)}/>

    </svg>
  );
});

SanitizerIcon.displayName = 'SanitizerIcon';

export default SanitizerIcon;
