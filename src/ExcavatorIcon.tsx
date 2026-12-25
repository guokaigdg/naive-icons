import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ExcavatorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M27 25L20 9L8 17V26" fill="none" strokeWidth={sw(4)}/>
<path d="M21 31L27 12H37L41 31Z" fill="#E9C46A"/>
<path d="M30 17H34L36 24H28Z" fill="#264653"/>
<path d="M7 22Q2 33 17 30L11 23Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<rect x="15" y="31" width="27" height="10" rx="5" fill="#264653"/>
<path d="M22 36H35" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

ExcavatorIcon.displayName = 'ExcavatorIcon';

export default ExcavatorIcon;
