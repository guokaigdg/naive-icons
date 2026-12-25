import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SoccerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#FAEDCD"/>
<path d="M24 15L33 21L29 31H19L15 21Z" fill="#264653" stroke="none"/>
<path d="M24 7V16M9 18L16 21M32 21L39 18M19 29L15 37M29 29L34 37" fill="none" strokeWidth={sw(2.5)}/>
<path d="M17 9L24 6L31 9L24 12M8 16L12 19L6 26M40 16L36 19L42 26M10 34L18 34L21 41M38 34L30 34L27 41Z" fill="#264653" stroke="none"/>

    </svg>
  );
});

SoccerIcon.displayName = 'SoccerIcon';

export default SoccerIcon;
