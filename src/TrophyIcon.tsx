import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TrophyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 12H6Q6 26 17 26M35 12H42Q42 26 31 26M24 29V37" fill="none" strokeWidth={sw(3.5)}/>
<path d="M13 8H35Q35 30 24 30Q13 30 13 8Z" fill="#E9C46A"/>
<path d="M19 13L20 19" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<rect x="15" y="35" width="18" height="7" rx="2" fill="#264653"/>

    </svg>
  );
});

TrophyIcon.displayName = 'TrophyIcon';

export default TrophyIcon;
