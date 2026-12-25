import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EggIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 25C6 17 10 7 16 7C22 7 27 19 26 26Q24 34 16 34Q7 34 7 25Z" fill="#E9C46A"/>
<path d="M12 20L14 15" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M18 29C20 23 29 16 35 17C43 18 45 32 37 38C29 44 14 41 18 29Z" fill="#FFFFFF"/>
<circle cx="29" cy="30" r="6.5" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

EggIcon.displayName = 'EggIcon';

export default EggIcon;
