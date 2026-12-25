import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IronIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 15Q13 9 21 9H33L37 23" fill="none" strokeWidth={sw(5)}/>
<path d="M7 35Q13 19 27 19H37L41 35Z" fill="#2A9D8F"/>
<path d="M7 37H41" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<circle cx="30" cy="26" r="5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

IronIcon.displayName = 'IronIcon';

export default IronIcon;
