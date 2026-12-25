import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AtmIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="8" width="34" height="29" rx="5" fill="#264653"/>
<rect x="11" y="12" width="23" height="6" rx="1" fill="#2A9D8F" stroke="none"/>
<circle cx="35" cy="15" r="3" fill="#E9C46A" stroke="none"/>
<path d="M14 26H34" fill="none" strokeWidth={sw(5)}/>
<path d="M16 26H32V42H16Z" fill="#588157"/>
<circle cx="24" cy="34" r="4" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

AtmIcon.displayName = 'AtmIcon';

export default AtmIcon;
