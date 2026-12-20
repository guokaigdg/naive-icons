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

<path d="M13 18 C10 14 5 15 5 20 C5 23 7 24 9 24 C7 25 6 27 8 29 C10 31 13 30 14 27 H34 C35 30 38 31 40 29 C42 27 41 25 39 24 C41 24 43 23 43 20 C43 15 38 14 35 18 C32 16 16 16 13 18 Z" fill="#FAEDCD"/>

    </svg>
  );
});

BoneIcon.displayName = 'BoneIcon';

export default BoneIcon;
