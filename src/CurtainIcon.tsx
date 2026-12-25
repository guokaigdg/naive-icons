import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CurtainIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 9H42" fill="none" strokeWidth={sw(4)}/>
<path d="M8 11H22Q21 22 14 26L19 40H8Z" fill="#E76F51"/>
<path d="M40 11H26Q27 22 34 26L29 40H40Z" fill="#E76F51"/>
<path d="M8 27H15M33 27H40" fill="none" stroke="#264653" strokeWidth={sw(4)}/>

    </svg>
  );
});

CurtainIcon.displayName = 'CurtainIcon';

export default CurtainIcon;
