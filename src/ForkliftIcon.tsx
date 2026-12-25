import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ForkliftIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 31V21H17V12H29V31Z" fill="#E9C46A"/>
<path d="M31 10V34H41M7 14V28" fill="none" strokeWidth={sw(4)}/>
<rect x="20" y="28" width="7" height="5" rx="1" fill="#264653" stroke="none"/>
<circle cx="13" cy="35" r="5" fill="#264653"/>
<circle cx="26" cy="35" r="5" fill="#264653"/>

    </svg>
  );
});

ForkliftIcon.displayName = 'ForkliftIcon';

export default ForkliftIcon;
