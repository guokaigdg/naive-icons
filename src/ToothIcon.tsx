import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToothIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 10 C10 14 10 24 12 30 L15 40 C16 42 20 42 21 39 L24 30 L27 39 C28 42 32 42 33 40 L36 30 C38 24 38 14 34 10 C30 6 18 6 14 10 Z" fill="#FFFFFF"/>

    </svg>
  );
});

ToothIcon.displayName = 'ToothIcon';

export default ToothIcon;
