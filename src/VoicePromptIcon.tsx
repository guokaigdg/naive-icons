import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VoicePromptIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="20" y="7" width="8" height="20" rx="4" fill="#2A9D8F"/>
<path d="M14 21 C14 29 34 29 34 21 M24 29 V36 M18 36 H30" strokeWidth={sw(2.8)} fill="none"/>
<path d="M38 8 L40 12 L44 14 L40 16 L38 20 L36 16 L32 14 L36 12 Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

VoicePromptIcon.displayName = 'VoicePromptIcon';

export default VoicePromptIcon;
