import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PromptIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="11" width="34" height="27" rx="6" fill="#FAEDCD"/>
<path d="M14 18L21 24L14 30" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M25 29H33" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M33 17V22" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>

    </svg>
  );
});

PromptIcon.displayName = 'PromptIcon';

export default PromptIcon;
