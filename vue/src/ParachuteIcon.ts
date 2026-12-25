import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ParachuteIcon = defineComponent({
  name: 'ParachuteIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 23C6 1 42 1 42 23Q34 17 30 23Q24 17 18 23Q12 17 6 23Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M7 23L20 35M41 23L28 35M18 23L23 35M30 23L25 35', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '18', y: '31', width: '12', height: '10', rx: '4', fill: '#E9C46A' }));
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

export default ParachuteIcon;
