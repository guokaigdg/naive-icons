import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClimbingIcon = defineComponent({
  name: 'ClimbingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(24 24 24)' }, [
          h('path', { d: 'M10 19C10 2 38 2 38 18Q38 24 32 34C26 44 10 40 10 28ZM17 19V28C17 34 23 35 26 30C29 25 31 21 31 18C31 11 17 11 17 19Z', fill: '#E9C46A' }),
          h('rect', { x: '8', y: '17', width: '11', height: '12', rx: '3', fill: '#264653', 'stroke-width': sw(3) }),
          h('path', { d: 'M12 22H15M12 26H15', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M25 28C18 34 27 44 39 35', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }),
        ]),
      );
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default ClimbingIcon;
