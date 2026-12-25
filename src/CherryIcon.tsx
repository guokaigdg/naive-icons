import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CherryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 30Q24 10 32 7L33 30" fill="none" strokeWidth={sw(3)}/>
<path d="M32 8Q23 17 15 7Q27 5 32 8Z" fill="#588157" stroke="none"/>
<circle cx="14" cy="29" r="9" fill="#E76F51"/>
<circle cx="34" cy="32" r="8" fill="#E76F51"/>
<circle cx="11" cy="27" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="31" cy="29" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

CherryIcon.displayName = 'CherryIcon';

export default CherryIcon;
