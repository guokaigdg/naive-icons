import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const BarberIcon = defineComponent({
  name: 'BarberIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '15', y: '12', width: '18', height: '25', rx: '2', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M17 30L31 17V25L20 35H17Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M17 18L23 13H31L17 26Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('rect', { x: '12', y: '7', width: '23', height: '8', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '12', y: '33', width: '23', height: '8', rx: '4', fill: '#2A9D8F' }));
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

export default BarberIcon;
