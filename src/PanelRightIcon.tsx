import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PanelRightIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-90 24 24)">
<rect x="6" y="8" width="36" height="32" rx="5" fill="#FAEDCD"/>
<rect x="8" y="30" width="32" height="8" rx="2" fill="#2A9D8F" stroke="none"/>
<path d="M6 29H42" fill="none" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

PanelRightIcon.displayName = 'PanelRightIcon';

export default PanelRightIcon;
