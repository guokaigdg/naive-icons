import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MilestoneIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 28V5" fill="none"/>
<path d="M24 7Q29 4 34 7Q38 9 41 7V17Q36 18 33 16Q30 14 24 16Z" fill="#E76F51"/>
<path d="M6 40L20 25Q24 20 28 25L42 40Z" fill="#2A9D8F"/>
<path d="M16 32L22 25Q24 23 26 25L32 32L26 30L22 33L20 30Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MilestoneIcon.displayName = 'MilestoneIcon';

export default MilestoneIcon;
