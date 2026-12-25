import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MusicIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 29V12L38 7V28" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<circle cx="12" cy="35" r="7" fill="#E76F51"/>
<circle cx="34" cy="32" r="7" fill="#E9C46A"/>
<path d="M16 18L37 13" fill="none" stroke="#264653" strokeWidth={sw(5)}/>

    </svg>
  );
});

MusicIcon.displayName = 'MusicIcon';

export default MusicIcon;
