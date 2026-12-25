import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MotorcycleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="33" r="7" fill="#264653"/>
<circle cx="35" cy="33" r="7" fill="#264653"/>
<path d="M13 33L20 19L27 30H22M35 33L32 11H27" fill="none" strokeWidth={sw(4)}/>
<path d="M16 22L29 17L33 25L21 29Z" fill="#E76F51"/>
<path d="M10 19H18" fill="none" strokeWidth={sw(4)}/>
<circle cx="13" cy="33" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="35" cy="33" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MotorcycleIcon.displayName = 'MotorcycleIcon';

export default MotorcycleIcon;
