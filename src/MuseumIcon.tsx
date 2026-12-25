import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MuseumIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 18L24 6L41 18Z" fill="#E9C46A"/>
<rect x="8" y="20" width="32" height="20" rx="2" fill="#264653"/>
<path d="M15 25V34M24 25V34M33 25V34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M6 40H42" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

MuseumIcon.displayName = 'MuseumIcon';

export default MuseumIcon;
