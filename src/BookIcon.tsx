import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BookIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="6" width="32" height="36" rx="4" fill="#FAEDCD"/>
<rect x="10" y="12" width="9" height="28" rx="2" fill="#2A9D8F" stroke="none"/>
<path d="M19 6V42M25 16H34" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

BookIcon.displayName = 'BookIcon';

export default BookIcon;
