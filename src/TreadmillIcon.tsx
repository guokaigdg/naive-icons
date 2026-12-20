import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TreadmillIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M5 31 H38 C41 31 43 33 43 35 C43 38 41 39 38 39 H9 C6 39 5 37 5 35 Z" fill="#264653"/>
<path d="M9 35 H37" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>
<path d="M36 31 V15" stroke="#264653" strokeWidth={sw(4)} fill="none"/>
<path d="M26 9 H42 L40 17 H28 Z" fill="#E76F51"/>
<path d="M30 13 H39" stroke="#FAEDCD" strokeWidth={sw(2.5)} fill="none"/>
<path d="M28 17 L19 21" stroke="#264653" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

TreadmillIcon.displayName = 'TreadmillIcon';

export default TreadmillIcon;
