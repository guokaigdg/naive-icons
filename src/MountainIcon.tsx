import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MountainIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 37L19 9L31 37Z" fill="#2A9D8F"/>
<path d="M20 37L33 20L42 37Z" fill="#E9C46A"/>
<path d="M14 22L19 12L23 22L19 20Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MountainIcon.displayName = 'MountainIcon';

export default MountainIcon;
