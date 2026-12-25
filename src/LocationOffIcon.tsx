import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LocationOffIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 42Q9 29 9 18C9 1 39 1 39 18Q39 29 24 42Z" fill="#2A9D8F"/>
<circle cx="24" cy="19" r="7" fill="#FAEDCD"/>
<path d="M8 39L40 9" fill="none" stroke="#FAEDCD" strokeWidth={sw(6)}/>
<path d="M8 39L40 9" fill="none" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

LocationOffIcon.displayName = 'LocationOffIcon';

export default LocationOffIcon;
