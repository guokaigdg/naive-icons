import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PictureInPictureIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="7" y="9" width="34" height="30" rx="4" fill="#FAEDCD"/>
<rect x="21" y="20" width="20" height="18" rx="4" fill="#2A9D8F"/>
<path d="M12 15L17 19M17 14V19H12" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

PictureInPictureIcon.displayName = 'PictureInPictureIcon';

export default PictureInPictureIcon;
