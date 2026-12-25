import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlagCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 7V42" fill="none" strokeWidth={sw(4)}/>
<path d="M9 10Q17 11 24 8Q32 5 40 9V27Q33 24 25 28Q17 28 9 28Z" fill="#E76F51"/>
<path d="M18 17L23 21L32 13" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>

    </svg>
  );
});

FlagCheckIcon.displayName = 'FlagCheckIcon';

export default FlagCheckIcon;
