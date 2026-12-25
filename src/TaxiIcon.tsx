import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TaxiIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M20 11V8H28V11" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M6 23L11 21L16 13H30L36 22Q42 22 42 28V34H6Z" fill="#E9C46A"/>
<path d="M18 16H22V23H14ZM25 16H29L33 23H25Z" fill="#264653" stroke="none"/>
<circle cx="14" cy="35" r="4.5" fill="#FAEDCD"/>
<circle cx="34" cy="35" r="4.5" fill="#FAEDCD"/>

    </svg>
  );
});

TaxiIcon.displayName = 'TaxiIcon';

export default TaxiIcon;
