import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BusIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="10" width="34" height="25" rx="5" fill="#E9C46A"/>
<rect x="11" y="13" width="24" height="12" rx="2" fill="#264653" stroke="none"/>
<path d="M19 25V15M28 25V15" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M36 30H39" fill="none" strokeWidth={sw(3)}/>
<circle cx="14" cy="36" r="5" fill="#264653"/>
<circle cx="34" cy="36" r="5" fill="#264653"/>
<circle cx="14" cy="36" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="34" cy="36" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BusIcon.displayName = 'BusIcon';

export default BusIcon;
