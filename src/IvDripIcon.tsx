import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IvDripIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 6 H40 M24 6 V12" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M15 12 H33 V34 C33 37 30 39 27 39 H21 C18 39 15 37 15 34 Z" fill="#FAEDCD"/>
<path d="M16.5 24 H31.5 V34 C31.5 36.5 29.5 38 27 38 H21 C18.5 38 16.5 36.5 16.5 34 Z" fill="#2A9D8F" stroke="none"/>
<path d="M24 39 V43" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>
<circle cx="24" cy="41" r="2.5" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

IvDripIcon.displayName = 'IvDripIcon';

export default IvDripIcon;
