import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RangeHoodIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="17" y="8" width="14" height="15" rx="2" fill="#264653"/>
<path d="M16 20H32L41 29V34H7V29Z" fill="#2A9D8F"/>
<path d="M9 28H39" fill="none" strokeWidth={sw(3)}/>
<path d="M20 20V13" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M15 39V41M33 39V41" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>

    </svg>
  );
});

RangeHoodIcon.displayName = 'RangeHoodIcon';

export default RangeHoodIcon;
