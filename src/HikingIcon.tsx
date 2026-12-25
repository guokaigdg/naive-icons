import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HikingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M39 8L33 36" fill="none" strokeWidth={sw(3)}/>
<path d="M39 8L37 15" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>
<path d="M7 10Q10 14 19 10L25 23Q26 26 33 27Q42 28 41 37L6 37Z" fill="#8B5E3C"/>
<path d="M6 34Q26 37 41 33V40H6Z" fill="#264653" strokeWidth={sw(3)}/>
<path d="M17 19L22 17M20 24L25 22" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<circle cx="12" cy="26" r="2.4" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

HikingIcon.displayName = 'HikingIcon';

export default HikingIcon;
