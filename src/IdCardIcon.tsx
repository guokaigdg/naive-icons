import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IdCardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="14" width="34" height="25" rx="5" fill="#264653"/>
<circle cx="16" cy="10" r="5" fill="#E9C46A"/>
<circle cx="16" cy="23" r="4" fill="#FAEDCD" stroke="none"/>
<path d="M10 33Q16 22 22 33Z" fill="#FAEDCD" stroke="none"/>
<path d="M26 23H35M26 30H32" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

IdCardIcon.displayName = 'IdCardIcon';

export default IdCardIcon;
