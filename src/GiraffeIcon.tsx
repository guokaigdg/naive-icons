import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GiraffeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 13L13 7M25 13L26 6" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<path d="M13 41L15 21Q8 21 7 13L16 15Q24 9 30 17L39 23Q43 31 34 32L25 29L26 41Z" fill="#E9C46A"/>
<path d="M15 27Q26 29 15 34Z" fill="#8B5E3C" stroke="none"/>
<path d="M24 33Q17 37 24 39Z" fill="#8B5E3C" stroke="none"/>
<circle cx="25" cy="19" r="2.3" fill="#2A2A2A" stroke="none"/>
<ellipse cx="34" cy="26" rx="4" ry="3" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

GiraffeIcon.displayName = 'GiraffeIcon';

export default GiraffeIcon;
