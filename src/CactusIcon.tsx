import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CactusIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 40V32Q5 32 6 16Q10 11 14 16V22Q14 25 18 25V12C18 3 30 3 30 12V19Q34 19 34 14C35 8 43 9 42 16Q41 28 30 28V40Z" fill="#588157"/>
<path d="M11 40H37" fill="none" stroke="#E9C46A" strokeWidth={sw(5)}/>
<path d="M23 13V18" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

CactusIcon.displayName = 'CactusIcon';

export default CactusIcon;
