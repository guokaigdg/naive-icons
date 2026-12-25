import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LaptopIcon = defineComponent({
  name: 'LaptopIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '10', width: '30', height: '24', rx: '3', fill: '#264653' }));
      children.push(h('rect', { x: '13', y: '14', width: '22', height: '16', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M9 33H39L42 39H6Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M20 23L24 27L30 20', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(4) }));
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

export default LaptopIcon;
