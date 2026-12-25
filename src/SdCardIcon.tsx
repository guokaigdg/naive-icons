import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SdCardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 17L21 7H37V41H11Z" fill="#264653"/>
<path d="M22 12V19M27 12V19M32 12V19" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>
<rect x="16" y="26" width="17" height="11" rx="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

SdCardIcon.displayName = 'SdCardIcon';

export default SdCardIcon;
