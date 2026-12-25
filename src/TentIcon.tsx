import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TentIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 37L17 11L30 8L42 34L29 38Z" fill="#E9C46A"/>
<path d="M6 37L17 11L29 38Z" fill="#E76F51"/>
<path d="M12 35L17 22L22 35Z" fill="#264653" stroke="none"/>
<path d="M26 14L34 32" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M15 7L18 12L20 7" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

TentIcon.displayName = 'TentIcon';

export default TentIcon;
