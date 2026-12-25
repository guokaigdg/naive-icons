import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CinemaIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="15" width="35" height="25" rx="4" fill="#264653"/>
<path d="M7 12L39 6L41 14L9 20Z" fill="#E9C46A"/>
<path d="M14 12L21 17M24 10L31 15" fill="none" strokeWidth={sw(3)}/>
<path d="M20 25L30 29L20 35Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

CinemaIcon.displayName = 'CinemaIcon';

export default CinemaIcon;
