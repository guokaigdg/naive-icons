import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EggplantIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M29 11C36 7 41 13 38 22C34 33 22 45 11 39C5 36 5 25 14 23Q25 21 29 11Z" fill="#264653"/>
<path d="M23 13Q27 8 33 10L37 5L40 7L37 12Q42 14 41 22L34 18L30 23L29 16Z" fill="#588157" strokeWidth={sw(2.6)}/>
<path d="M12 32Q12 28 18 27" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.8)}/>

    </svg>
  );
});

EggplantIcon.displayName = 'EggplantIcon';

export default EggplantIcon;
