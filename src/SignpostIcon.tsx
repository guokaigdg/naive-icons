import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SignpostIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 6V42" fill="none" strokeWidth={sw(4)}/>
<path d="M6 10H33L41 16L33 22H6Z" fill="#E9C46A"/>
<path d="M42 27H14L7 33L14 39H42Z" fill="#2A9D8F"/>

    </svg>
  );
});

SignpostIcon.displayName = 'SignpostIcon';

export default SignpostIcon;
