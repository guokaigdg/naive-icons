import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DuckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 21L17 24Q14 9 25 8C36 6 39 19 33 24C41 30 35 40 22 40Q6 40 6 21Z" fill="#E9C46A"/>
<path d="M33 15L43 17Q42 23 33 22Z" fill="#E76F51" stroke="none"/>
<circle cx="28" cy="15" r="2.2" fill="#2A2A2A" stroke="none"/>
<path d="M15 29Q20 35 26 30" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>

    </svg>
  );
});

DuckIcon.displayName = 'DuckIcon';

export default DuckIcon;
