import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GroupChatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 10 H26 V22 H16 L11 27 V22 H6 Z" fill="#E9C46A"/>
<path d="M16 20 H40 V33 H30 L24 39 V33 H16 Z" fill="#2A9D8F"/>
<circle cx="13" cy="16" r="2" fill="#264653" stroke="none"/>
<circle cx="22" cy="16" r="2" fill="#264653" stroke="none"/>
<circle cx="26" cy="27" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="33" cy="27" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

GroupChatIcon.displayName = 'GroupChatIcon';

export default GroupChatIcon;
