import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RaspberryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 27 C 14 18 18 13 24 13 C 30 13 34 18 34 27 C 34 34 30 38 24 38 C 18 38 14 34 14 27 Z" fill="#F4A6A4"/>
<ellipse cx="19.5" cy="11.5" rx="4.4" ry="2.6" transform="rotate(30 19.5 11.5)" fill="#588157" strokeWidth={sw(2)}/>
<ellipse cx="28.5" cy="11.5" rx="4.4" ry="2.6" transform="rotate(-30 28.5 11.5)" fill="#588157" strokeWidth={sw(2)}/>
<path d="M24 13 L24 8" stroke="#588157" strokeWidth={sw(2.6)}/>
<circle cx="19" cy="22" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="24" cy="20.5" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="29" cy="22" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="17.5" cy="28.5" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="23" cy="27" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="30.5" cy="28.5" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="20" cy="34" r="1.6" fill="#E76F51" stroke="none"/>
<circle cx="28" cy="34" r="1.6" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

RaspberryIcon.displayName = 'RaspberryIcon';

export default RaspberryIcon;
