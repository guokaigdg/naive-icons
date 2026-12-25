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

<path d="M24 6L30 11L39 10L34 18H14L8 11L19 13Z" fill="#588157" stroke="none"/>
<circle cx="15" cy="19" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="24" cy="18" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="33" cy="19" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="20" cy="27" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="30" cy="27" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>
<circle cx="24" cy="35" r="5" fill="#E76F51" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

RaspberryIcon.displayName = 'RaspberryIcon';

export default RaspberryIcon;
