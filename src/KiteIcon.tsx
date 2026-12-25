import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KiteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 30C25 41 13 34 6 41" fill="none" stroke="#264653" strokeWidth={sw(2.8)}/>
<path d="M31 5L41 23L18 31L11 12Z" fill="#E9C46A" stroke="none"/>
<path d="M31 5L41 23L25 17ZM11 12L25 17L18 31Z" fill="#E76F51" stroke="none"/>
<path d="M31 5L25 17L11 12Z" fill="#FAEDCD" stroke="none"/>
<path d="M31 5L41 23L18 31L11 12Z" fill="none"/>
<path d="M31 6L18 31M12 12L40 23" fill="none" strokeWidth={sw(2.6)}/>
<path d="M13 37Q10 36 9 32L14.5 33L13 37Q17 38 17 42L10 43Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

KiteIcon.displayName = 'KiteIcon';

export default KiteIcon;
