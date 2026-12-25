import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrownIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 14L17 21L24 8L31 21L41 14L36 37H12Z" fill="#E9C46A"/>
<path d="M11 30H37" fill="none" strokeWidth={sw(3)}/>
<circle cx="24" cy="24" r="4" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CrownIcon.displayName = 'CrownIcon';

export default CrownIcon;
