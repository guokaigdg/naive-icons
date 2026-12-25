import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AngelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="26" r="16" fill="#E9C46A"/>
<circle cx="18" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M18 29Q24 36 30 29" fill="none" strokeWidth={sw(3)}/>
<ellipse cx="24" cy="10" rx="14" ry="4" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

AngelIcon.displayName = 'AngelIcon';

export default AngelIcon;
