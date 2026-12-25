import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NervousIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<circle cx="16" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<rect x="16" y="28" width="16" height="6" rx="3" fill="#FAEDCD" stroke="none"/>
<path d="M20 29V33M26 29V33" fill="none" strokeWidth={sw(2)}/>
<path d="M35 9Q26 21 35 21Q45 21 35 9Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

NervousIcon.displayName = 'NervousIcon';

export default NervousIcon;
