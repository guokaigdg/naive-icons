import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BambooIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 9L25 6L26 41H15Z" fill="#588157"/>
<path d="M17 10L23 8V12H17Z" fill="#FAEDCD" stroke="none"/>
<path d="M13 18H27M14 30H27" fill="none" strokeWidth={sw(3)}/>
<path d="M27 19Q26 5 42 6Q38 16 27 19M26 19Q40 12 43 26Q32 27 26 19M15 31Q4 31 4 18Q13 18 15 31Z" fill="#588157" stroke="none"/>

    </svg>
  );
});

BambooIcon.displayName = 'BambooIcon';

export default BambooIcon;
