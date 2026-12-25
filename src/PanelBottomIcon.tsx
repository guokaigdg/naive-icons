import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PanelBottomIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M6 27H42V36Q42 41 37 41H11Q6 41 6 36Z" fill="#2A9D8F"/>
<circle cx="15" cy="34" r="2.5" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="34" r="2.5" fill="#FAEDCD" stroke="none"/>
<circle cx="33" cy="34" r="2.5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

PanelBottomIcon.displayName = 'PanelBottomIcon';

export default PanelBottomIcon;
