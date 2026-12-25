import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SirenIcon = defineComponent({
  name: 'SirenIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '12', y: '9', width: '24', height: '29', rx: '9', fill: '#E76F51' }));
      children.push(h('rect', { x: '7', y: '33', width: '33', height: '8', rx: '2', fill: '#264653' }));
      children.push(h('path', { d: 'M18 24V19Q19 15 22 15', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M8 13L6 11M39 12L42 9', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default SirenIcon;
