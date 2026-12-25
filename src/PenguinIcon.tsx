import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PenguinIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 41L21 39M27 39L34 41" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<path d="M12 24C6 0 42 0 36 24Q43 28 42 34L35 31C34 43 14 43 13 31L6 34Q5 28 12 24Z" fill="#264653"/>
<path d="M24 14C15 7 10 25 24 24C38 25 33 7 24 14Z" fill="#FFFFFF" stroke="none"/>
<ellipse cx="24" cy="31.5" rx="6.5" ry="5.6" fill="#FFFFFF" stroke="none"/>
<circle cx="19.5" cy="17" r="1.7" fill="#2A2A2A" stroke="none"/>
<circle cx="28.5" cy="17" r="1.7" fill="#2A2A2A" stroke="none"/>
<path d="M20 20Q24 17 28 20L24 23.3Z" fill="#E9C46A" stroke="none"/>
<path d="M13 25Q24 28 35 25M29.5 27L34 33" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

PenguinIcon.displayName = 'PenguinIcon';

export default PenguinIcon;
