import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RugbyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 38C5 17 16 6 37 7Q41 7 41 12C41 33 29 42 11 41Q7 41 7 38Z" fill="#8B5E3C"/>
<path d="M9 30L18 39H12Q9 39 9 36ZM30 9L39 18V12Q39 9 36 9Z" fill="#FAEDCD" stroke="none"/>
<path d="M17 31L31 17M16 25L23 32M21 20L28 27M26 15L33 22" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

RugbyIcon.displayName = 'RugbyIcon';

export default RugbyIcon;
