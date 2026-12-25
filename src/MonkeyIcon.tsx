import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MonkeyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 15C3 9 2 30 13 28H35C46 30 45 9 33 15Z" fill="#8B5E3C"/>
<path d="M11 25C8 17 15 10 21 10L20 6Q26 6 28 10C36 11 40 19 37 25Q42 40 24 41Q6 40 11 25Z" fill="#8B5E3C"/>
<path d="M15 26C11 18 18 12 24 19C30 12 37 18 33 26C41 39 7 39 15 26Z" fill="#FAEDCD" stroke="none"/>
<circle cx="19" cy="23" r="1.9" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="23" r="1.9" fill="#2A2A2A" stroke="none"/>
<path d="M20 30Q24 34 28 30" fill="none" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

MonkeyIcon.displayName = 'MonkeyIcon';

export default MonkeyIcon;
