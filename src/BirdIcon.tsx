import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BirdIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 27 C10 19 17 13 26 13 C34 13 39 18 39 25 C39 33 33 38 25 38 C17 38 10 35 10 27 Z" fill="#2A9D8F"/>
<path d="M37 21 C41 21 43 22 43 24 C43 26 40 27 37 26 Z" fill="#E76F51" stroke="none"/>
<path d="M14 24 C18 21 26 22 29 27 C25 31 18 31 14 27 Z" fill="#FAEDCD" stroke="none"/>
<circle cx="33" cy="20" r="1.5" fill="#2A2A2A" stroke="none"/>
<path d="M20 38 V42 M28 37 V42" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

BirdIcon.displayName = 'BirdIcon';

export default BirdIcon;
