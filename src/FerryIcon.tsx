import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FerryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 27V15H38V27Z" fill="#FAEDCD"/>
<path d="M7 26L24 21L41 26L36 37H12Z" fill="#E76F51"/>
<path d="M24 36V24M18 13V8H30V13" fill="none" strokeWidth={sw(3)}/>
<rect x="14" y="17" width="20" height="3" rx="1" fill="#264653" stroke="none"/>
<path d="M8 41Q15 37 24 41Q33 37 40 41" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

FerryIcon.displayName = 'FerryIcon';

export default FerryIcon;
