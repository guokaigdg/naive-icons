import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BookshelfIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="7" width="33" height="35" rx="2" fill="#8B5E3C"/>
<path d="M8 25H40" fill="none" strokeWidth={sw(3)}/>
<rect x="11" y="14" width="11" height="9" rx="1" fill="#FAEDCD" stroke="none"/>
<rect x="25" y="10" width="9" height="13" rx="1" fill="#E9C46A" stroke="none"/>
<rect x="11" y="26" width="5" height="12" rx="1" fill="#2A9D8F" stroke="none"/>
<rect x="19" y="27" width="11" height="11" rx="1" fill="#F4A6A4" stroke="none"/>
<rect x="31" y="27" width="6" height="11" rx="1" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BookshelfIcon.displayName = 'BookshelfIcon';

export default BookshelfIcon;
