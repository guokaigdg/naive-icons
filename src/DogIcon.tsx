import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DogIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<ellipse cx="24" cy="26" rx="14" ry="14" fill="#FAEDCD"/>
<path d="M9 16Q18 14 18 11L13 28Q6 28 7 19Z" fill="#8B5E3C" strokeWidth={sw(2.8)}/>
<path d="M39 16Q30 14 30 11L35 28Q42 28 41 19Z" fill="#8B5E3C" strokeWidth={sw(2.8)}/>
<circle cx="17" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="23" r="2" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="29" rx="4" ry="3" fill="#2A2A2A" stroke="none"/>
<path d="M21 34Q24 37 27 34" fill="none" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

DogIcon.displayName = 'DogIcon';

export default DogIcon;
