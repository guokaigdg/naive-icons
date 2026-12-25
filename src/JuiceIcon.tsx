import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JuiceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 15H37L33 40H15Z" fill="#FAEDCD"/>
<path d="M14 22H34L31 38H17Z" fill="#E9C46A" stroke="none"/>
<path d="M24 19L30 6H38" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<circle cx="14" cy="17" r="8" fill="#E76F51"/>

    </svg>
  );
});

JuiceIcon.displayName = 'JuiceIcon';

export default JuiceIcon;
