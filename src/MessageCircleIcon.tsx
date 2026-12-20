import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MessageCircleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 8 C 34 8 41 15 41 24 C 41 33 34 40 24 40 C 21 40 18 39 16 38 L10 41 L12 34 C 9 31 7 28 7 24 C 7 15 14 8 24 8 Z" fill="#F4A6A4"/>
<circle cx="17" cy="22" r="1.8" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="22" r="1.8" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="22" r="1.8" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

MessageCircleIcon.displayName = 'MessageCircleIcon';

export default MessageCircleIcon;
