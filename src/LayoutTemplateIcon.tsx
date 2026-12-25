import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LayoutTemplateIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<rect x="8" y="10" width="32" height="8" rx="2" fill="#2A9D8F" stroke="none"/>
<rect x="11" y="20" width="10" height="16" rx="3" fill="#E9C46A"/>
<path d="M25 24H35M25 32H32" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

LayoutTemplateIcon.displayName = 'LayoutTemplateIcon';

export default LayoutTemplateIcon;
