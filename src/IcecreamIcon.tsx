import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IcecreamIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 25L21 40Q24 44 27 40L36 25Z" fill="#E9C46A"/>
<path d="M18 29L26 36" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.6)}/>
<path d="M13 27C7 27 7 19 13 18Q11 12 20 11Q24 10 22 6C29 6 33 11 32 15Q37 15 36 20C42 24 37 29 31 28Z" fill="#F4A6A4"/>
<path d="M14 18Q22 20 28 16" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M14 27Q25 28 34 24" fill="none" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

IcecreamIcon.displayName = 'IcecreamIcon';

export default IcecreamIcon;
