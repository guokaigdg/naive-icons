import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToggleRightIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="5.5" y="12.5" width="37" height="23" rx="11.5" fill="#2A9D8F"/>
<circle cx="30.5" cy="24" r="7.5" fill="#FAEDCD" stroke="none"/>
<path d="M14.5 21V27" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

ToggleRightIcon.displayName = 'ToggleRightIcon';

export default ToggleRightIcon;
