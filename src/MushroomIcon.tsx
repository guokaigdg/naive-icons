import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MushroomIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 23L15 39Q24 43 33 39L29 23Z" fill="#FAEDCD"/>
<path d="M7 26C9 1 39 1 41 26Q24 31 7 26Z" fill="#E76F51"/>
<circle cx="17" cy="19" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="30" cy="20" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="14" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MushroomIcon.displayName = 'MushroomIcon';

export default MushroomIcon;
