import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BoneIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(44 24 24)">
<path d="M17 15C9 11 17 1 24 7C31 1 39 11 31 15Q26 24 31 33C39 37 31 47 24 41C17 47 9 37 17 33Q22 24 17 14Z" fill="#FAEDCD"/>
<path d="M20 34Q23 31 23 26" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

BoneIcon.displayName = 'BoneIcon';

export default BoneIcon;
