import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FeatherIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 34Q8 29 12 21L16 23L15 16Q24 5 40 6Q44 17 34 26L27 25L30 29Q22 37 12 34Z" fill="#2A9D8F"/>
<path d="M7 42Q15 29 33 13" fill="none" stroke="#264653" strokeWidth={sw(3)}/>
<path d="M16 30L31 15" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.8)}/>

    </svg>
  );
});

FeatherIcon.displayName = 'FeatherIcon';

export default FeatherIcon;
