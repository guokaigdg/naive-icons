import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BulbIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 30H31V36Q31 42 24 42Q17 42 17 36Z" fill="#264653"/>
<path d="M17 32C17 26 10 26 10 18C10 1 38 1 38 18C38 26 31 27 31 32Z" fill="#E9C46A"/>
<path d="M24 31V24L18 19M24 24L30 19" fill="none" strokeWidth={sw(2.8)}/>
<path d="M16 15Q17 12 20 11" fill="none" stroke="#FFFFFF" strokeWidth={sw(3)}/>
<path d="M20 36H28" fill="none" stroke="#FAEDCD" strokeWidth={sw(2)}/>

    </svg>
  );
});

BulbIcon.displayName = 'BulbIcon';

export default BulbIcon;
