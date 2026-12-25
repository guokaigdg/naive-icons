import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NoodleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 10L41 6M13 13L41 13" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.5)}/>
<path d="M16 12C13 18 20 19 16 28M23 12C20 18 27 19 23 28M30 13C27 18 34 19 30 28" fill="none" stroke="#E9C46A" strokeWidth={sw(3.4)}/>
<path d="M6 25Q24 27 42 25Q40 37 29 39H19Q8 36 6 25Z" fill="#E76F51"/>
<path d="M18 41H30" fill="none" strokeWidth={sw(3)}/>
<path d="M12 30L17 34" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

NoodleIcon.displayName = 'NoodleIcon';

export default NoodleIcon;
