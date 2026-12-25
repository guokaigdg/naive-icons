import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BookmarkCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 9Q11 6 15 6H33Q37 6 37 9V41L24 33L11 41Z" fill="#2A9D8F"/>
<path d="M16 19L22 25L32 14" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>

    </svg>
  );
});

BookmarkCheckIcon.displayName = 'BookmarkCheckIcon';

export default BookmarkCheckIcon;
