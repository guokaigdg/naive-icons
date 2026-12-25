import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThumbsDownIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(180 24 24)">
<path d="M12 22Q22 17 22 7C27 3 32 9 29 18H38Q45 19 41 26Q44 31 39 34Q39 40 33 40H23L12 37Z" fill="#E9C46A"/>
<path d="M35 26H41M34 33H39" fill="none" strokeWidth={sw(2.6)}/>
<rect x="6" y="20" width="9" height="20" rx="3" fill="#2A9D8F"/>
</g>

    </svg>
  );
});

ThumbsDownIcon.displayName = 'ThumbsDownIcon';

export default ThumbsDownIcon;
