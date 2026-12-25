import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KeyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="31" cy="17" r="10" fill="#264653"/>
<circle cx="31" cy="17" r="3" fill="#E9C46A" stroke="none"/>
<path d="M24 25L10 39M14 34L9 30M18 30L15 27" fill="none" strokeWidth={sw(6)}/>

    </svg>
  );
});

KeyIcon.displayName = 'KeyIcon';

export default KeyIcon;
