import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GripVerticalIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="17" cy="14" r="2.8" fill="#2A2A2A"/>
<circle cx="31" cy="14" r="2.8" fill="#2A2A2A"/>
<circle cx="17" cy="24" r="2.8" fill="#2A2A2A"/>
<circle cx="31" cy="24" r="2.8" fill="#2A2A2A"/>
<circle cx="17" cy="34" r="2.8" fill="#2A2A2A"/>
<circle cx="31" cy="34" r="2.8" fill="#2A2A2A"/>

    </svg>
  );
});

GripVerticalIcon.displayName = 'GripVerticalIcon';

export default GripVerticalIcon;
