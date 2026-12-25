import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TurtleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 27H27Q28 16 35 16C45 16 45 31 34 29L31 32Q35 38 29 39L24 33H16Q12 41 9 36L11 31L6 30Z" fill="#2A9D8F"/>
<path d="M7 28C7 7 29 6 31 28Q19 32 7 28Z" fill="#588157"/>
<path d="M12 24L16 20L22 20L26 24M16 20L16 16M22 20L23 16" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>
<circle cx="37" cy="21" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

TurtleIcon.displayName = 'TurtleIcon';

export default TurtleIcon;
