import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BoxingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 34V27Q4 23 8 16Q10 12 15 16Q14 6 25 7Q40 7 40 19Q40 27 34 33Z" fill="#E76F51"/>
<rect x="12" y="31" width="23" height="10" rx="3" fill="#264653"/>
<path d="M15 16Q21 21 24 20" fill="none" strokeWidth={sw(3)}/>
<path d="M20 36H28" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BoxingIcon.displayName = 'BoxingIcon';

export default BoxingIcon;
