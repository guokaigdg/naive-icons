import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BaseballIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 31L6 17Q6 12 11 13L15 23L12 11Q12 6 17 8L21 20L20 9Q21 4 26 7L28 20L29 12Q31 7 35 11L33 25Q42 18 42 25Q38 33 30 40L16 41Z" fill="#8B5E3C"/>
<circle cx="27" cy="23" r="10" fill="#FFFFFF" strokeWidth={sw(3)}/>
<path d="M22 17Q27 21 22 29M32 17Q28 24 32 29" fill="none" stroke="#E76F51" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

BaseballIcon.displayName = 'BaseballIcon';

export default BaseballIcon;
