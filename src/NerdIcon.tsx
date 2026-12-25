import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NerdIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<circle cx="16" cy="20" r="6" fill="#FAEDCD" strokeWidth={sw(2.5)}/>
<circle cx="32" cy="20" r="6" fill="#FAEDCD" strokeWidth={sw(2.5)}/>
<circle cx="17" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M22 20H26M17 30Q24 33 31 30" fill="none" strokeWidth={sw(3)}/>
<rect x="22" y="31" width="5" height="5" rx="1" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

NerdIcon.displayName = 'NerdIcon';

export default NerdIcon;
