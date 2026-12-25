import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PanelTopIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="7" width="36" height="34" rx="5" fill="#FAEDCD"/>
<path d="M6 21H42V12Q42 7 37 7H11Q6 7 6 12Z" fill="#2A9D8F"/>
<circle cx="15" cy="14" r="2.5" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="14" r="2.5" fill="#FAEDCD" stroke="none"/>
<circle cx="33" cy="14" r="2.5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

PanelTopIcon.displayName = 'PanelTopIcon';

export default PanelTopIcon;
