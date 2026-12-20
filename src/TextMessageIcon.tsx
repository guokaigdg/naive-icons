import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TextMessageIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 10 H41 V32 H25 L16 40 V32 H7 Z" fill="#2A9D8F"/>
<circle cx="16" cy="21" r="2.6" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="21" r="2.6" fill="#FAEDCD" stroke="none"/>
<circle cx="32" cy="21" r="2.6" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

TextMessageIcon.displayName = 'TextMessageIcon';

export default TextMessageIcon;
