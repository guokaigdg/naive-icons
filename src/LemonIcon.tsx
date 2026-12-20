import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LemonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 29 C9 27 9 24 11 21 C17 12 30 12 36 20 C39 20 42 21 42 24 C42 27 40 28 38 29 C33 38 20 40 12 34 C10 32 9 30 7 29 Z" fill="#E9C46A"/>
<ellipse cx="34" cy="12" rx="6" ry="3.8" transform="rotate(-28 34 12)" fill="#588157"/>
<path d="M15 24 C18 19 23 18 27 19" stroke="#FAEDCD" strokeWidth={sw(2.6)} fill="none"/>

    </svg>
  );
});

LemonIcon.displayName = 'LemonIcon';

export default LemonIcon;
