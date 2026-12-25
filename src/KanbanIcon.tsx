import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KanbanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="8" width="36" height="32" rx="5" fill="#FAEDCD"/>
<rect x="11" y="14" width="8" height="18" rx="3" fill="#2A9D8F" stroke="none"/>
<rect x="21" y="15" width="8" height="11" rx="3" fill="#E76F51" stroke="none"/>
<rect x="31" y="14" width="8" height="22" rx="3" fill="#264653" stroke="none"/>

    </svg>
  );
});

KanbanIcon.displayName = 'KanbanIcon';

export default KanbanIcon;
