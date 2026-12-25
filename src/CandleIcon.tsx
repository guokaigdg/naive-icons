import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CandleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="15" y="19" width="17" height="22" rx="4" fill="#E9C46A"/>
<path d="M24 5Q11 17 24 18Q37 17 24 5Z" fill="#E76F51"/>
<path d="M16 23H25V29Q28 32 29 27V23H32" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M10 41H38" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

CandleIcon.displayName = 'CandleIcon';

export default CandleIcon;
