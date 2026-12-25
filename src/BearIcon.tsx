import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BearIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="12" cy="14" r="6" fill="#8B5E3C"/>
<circle cx="36" cy="14" r="6" fill="#8B5E3C"/>
<circle cx="12" cy="14" r="2" fill="#F4A6A4" stroke="none"/>
<circle cx="36" cy="14" r="2" fill="#F4A6A4" stroke="none"/>
<ellipse cx="24" cy="26" rx="15" ry="14" fill="#8B5E3C"/>
<circle cx="17" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="31" rx="8" ry="6" fill="#FAEDCD" stroke="none"/>
<ellipse cx="24" cy="29" rx="3" ry="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

BearIcon.displayName = 'BearIcon';

export default BearIcon;
