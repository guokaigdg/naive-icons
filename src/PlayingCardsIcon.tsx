import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PlayingCardsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="10" width="23" height="26" rx="4" fill="#2A9D8F" transform="rotate(-12 24 24)"/>
<rect x="16" y="12" width="23" height="29" rx="4" fill="#FAEDCD" transform="rotate(9 24 24)"/>
<path d="M28 18L34 26L28 34L22 26Z" fill="#E76F51" stroke="none" transform="rotate(9 24 24)"/>

    </svg>
  );
});

PlayingCardsIcon.displayName = 'PlayingCardsIcon';

export default PlayingCardsIcon;
