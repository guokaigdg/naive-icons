import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AngryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E76F51"/>
<path d="M13 17L21 21M35 17L27 21M18 33Q24 26 30 33" fill="none" strokeWidth={sw(4)}/>
<circle cx="19" cy="22" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="22" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

AngryIcon.displayName = 'AngryIcon';

export default AngryIcon;
