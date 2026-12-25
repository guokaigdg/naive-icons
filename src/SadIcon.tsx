import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SadIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M12 19Q16 19 19 15M29 15Q32 19 36 19M18 33Q24 27 30 33" fill="none" strokeWidth={sw(3)}/>
<circle cx="17" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M34 23Q26 34 34 34Q41 34 34 23Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

SadIcon.displayName = 'SadIcon';

export default SadIcon;
