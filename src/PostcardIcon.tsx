import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PostcardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 10L42 12V38L6 36Z" fill="#FAEDCD"/>
<rect x="29" y="15" width="8" height="8" rx="1" fill="#E76F51" strokeWidth={sw(2.5)}/>
<path d="M28 28H37M28 32H34" fill="none" strokeWidth={sw(2.4)}/>
<path d="M8 30L14 21L19 26L24 20V35L8 34Z" fill="#2A9D8F" stroke="none"/>
<circle cx="14" cy="17" r="3.6" fill="#E9C46A" stroke="none"/>
<path d="M24 11V36" fill="none" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

PostcardIcon.displayName = 'PostcardIcon';

export default PostcardIcon;
