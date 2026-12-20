import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedalIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="13" y="7" width="8" height="17" rx="3" fill="#E76F51" transform="rotate(-25 17 15.5)"/>
<rect x="27" y="7" width="8" height="17" rx="3" fill="#2A9D8F" transform="rotate(25 31 15.5)"/>
<circle cx="24" cy="30" r="11" fill="#E9C46A"/>
<circle cx="24" cy="30" r="6" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<circle cx="24" cy="30" r="2.5" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

MedalIcon.displayName = 'MedalIcon';

export default MedalIcon;
