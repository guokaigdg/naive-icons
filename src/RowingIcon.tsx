import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RowingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 19Q24 22 42 19L36 30Q34 33 30 33H17Q14 33 12 30Z" fill="#E76F51"/>
<path d="M34 7L19 25" fill="none" strokeWidth={sw(4)}/>
<path d="M20 21L24 25L17 34Q14 38 9 32Q7 30 11 27Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M7 40Q11 37 16 40T26 40T36 40L41 39" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

RowingIcon.displayName = 'RowingIcon';

export default RowingIcon;
