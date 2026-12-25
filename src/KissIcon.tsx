import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KissIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="22" cy="24" r="17" fill="#E9C46A"/>
<circle cx="16" cy="20" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M26 20L31 18M21 26Q30 27 24 29Q30 32 21 33" fill="none" strokeWidth={sw(3)}/>
<path d="M36 35Q27 28 32 25Q35 23 37 26Q42 22 44 27Q44 31 36 35Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

KissIcon.displayName = 'KissIcon';

export default KissIcon;
