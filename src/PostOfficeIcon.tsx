import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PostOfficeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 16H39V40H9Z" fill="#E9C46A"/>
<path d="M6 40H42" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<rect x="19" y="27" width="10" height="13" rx="1" fill="#264653" stroke="none"/>
<path d="M14 28V33M34 28V33" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<rect x="12" y="7" width="24" height="16" rx="3" fill="#FAEDCD"/>
<path d="M14 10L24 17L34 10" fill="none" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

PostOfficeIcon.displayName = 'PostOfficeIcon';

export default PostOfficeIcon;
