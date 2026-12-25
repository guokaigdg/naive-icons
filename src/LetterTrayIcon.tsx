import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LetterTrayIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 10H36L42 30H6Z" fill="#E9C46A"/>
<rect x="13" y="19" width="23" height="13" rx="2" fill="#FAEDCD"/>
<path d="M7 26H18V31H30V26H41V39H7Z" fill="#2A9D8F"/>

    </svg>
  );
});

LetterTrayIcon.displayName = 'LetterTrayIcon';

export default LetterTrayIcon;
