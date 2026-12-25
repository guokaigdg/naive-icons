import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChurchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 22H42V41H6Z" fill="#FAEDCD"/>
<path d="M6 22L12 10L18 22M30 22L36 10L42 22Z" fill="#E76F51"/>
<path d="M16 41V22L24 14L32 22V41Z" fill="#E9C46A"/>
<path d="M24 5V15M20 9H28" fill="none" strokeWidth={sw(3)}/>
<path d="M20 40V34Q24 28 28 34V40Z" fill="#264653" stroke="none"/>
<circle cx="12" cy="29" r="2.2" fill="#264653" stroke="none"/>
<circle cx="36" cy="29" r="2.2" fill="#264653" stroke="none"/>
<circle cx="24" cy="23" r="3" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

ChurchIcon.displayName = 'ChurchIcon';

export default ChurchIcon;
