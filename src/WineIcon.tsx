import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WineIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 9H36C43 37 5 37 12 9Z" fill="#FAEDCD"/>
<path d="M24 29V41M16 41H32" fill="none" strokeWidth={sw(4)}/>
<path d="M14 17H34Q32 28 24 28Q15 27 14 17Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

WineIcon.displayName = 'WineIcon';

export default WineIcon;
