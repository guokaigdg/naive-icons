import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThinkingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="22" cy="23" r="17" fill="#E9C46A"/>
<path d="M12 18L20 15M28 17H34M18 28L26 27" fill="none" strokeWidth={sw(3)}/>
<circle cx="19" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="32" cy="21" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M13 34Q11 27 16 30L21 34L31 31Q37 31 34 36L24 41H18Z" fill="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

ThinkingIcon.displayName = 'ThinkingIcon';

export default ThinkingIcon;
