import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VoicemailIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 33H34" fill="none" strokeWidth={sw(4)}/>
<circle cx="14" cy="25" r="8.5" fill="#2A9D8F"/>
<circle cx="34" cy="25" r="8.5" fill="#E76F51"/>
<circle cx="14" cy="25" r="3.8" fill="#FFFFFF" stroke="none"/>
<circle cx="34" cy="25" r="3.8" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

VoicemailIcon.displayName = 'VoicemailIcon';

export default VoicemailIcon;
