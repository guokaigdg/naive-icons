import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const StoreIcon = defineComponent({
  name: 'StoreIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '16', width: '30', height: '24', rx: '2', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '25', y: '26', width: '9', height: '14', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('rect', { x: '14', y: '26', width: '7', height: '7', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M6 18L10 8H38L42 18Q40 25 33 20Q29 25 24 20Q19 25 15 20Q8 25 6 18Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M14 10H20L19 21Q16 21 14 18Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M28 10H34L34 18Q31 21 29 21Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default StoreIcon;
