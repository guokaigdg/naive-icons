import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhaleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 9Q19 7 24 19Q29 7 42 9Q40 21 32 22Q27 24 28 31H20Q21 24 16 22Q8 21 6 9Z" fill="#2A9D8F"/>
<path d="M12 13Q17 14 20 19M36 13Q31 14 28 19" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>
<path d="M6 30Q11 35 15 31Q19 27 24 31Q28 35 33 31Q38 27 42 31" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M12 38Q17 41 22 38Q27 35 32 39" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

WhaleIcon.displayName = 'WhaleIcon';

export default WhaleIcon;
