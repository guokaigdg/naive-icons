import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const InkBottleIcon = defineComponent({
  name: 'InkBottleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 13H32V19Q40 21 40 28V36Q40 40 35 40H13Q8 40 8 35V28Q8 21 16 19Z', fill: '#264653' }));
      children.push(h('rect', { x: '14', y: '8', width: '20', height: '8', rx: '2', fill: '#8B5E3C' }));
      children.push(h('rect', { x: '16', y: '23', width: '16', height: '13', rx: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '30', rx: '3', ry: '4', fill: '#2A9D8F', stroke: 'none' }));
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

export default InkBottleIcon;
