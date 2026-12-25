import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CodeReviewIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="8" width="31" height="26" rx="4" fill="#FAEDCD"/>
<path d="M16 15L11 19L16 23M24 15L29 19L24 23" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M36 35L41 40" fill="none" strokeWidth={sw(5)}/>
<circle cx="30" cy="29" r="9" fill="#E9C46A"/>
<path d="M27 30L32 26" fill="none" stroke="#264653" strokeWidth={sw(3)}/>

    </svg>
  );
});

CodeReviewIcon.displayName = 'CodeReviewIcon';

export default CodeReviewIcon;
