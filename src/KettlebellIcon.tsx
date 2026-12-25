import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KettlebellIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 18Q11 6 24 7Q37 6 33 18" fill="none" strokeWidth={sw(5)}/>
<path d="M14 17Q24 14 34 17Q45 28 35 40H13Q3 29 14 17Z" fill="#2A9D8F"/>
<circle cx="24" cy="28" r="6" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

KettlebellIcon.displayName = 'KettlebellIcon';

export default KettlebellIcon;
