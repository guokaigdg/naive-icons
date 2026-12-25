import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const RowsIcon = defineComponent({
  name: 'RowsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '8', width: '36', height: '13', rx: '4.5', fill: '#E9C46A' }));
      children.push(h('rect', { x: '6', y: '27', width: '36', height: '13', rx: '4.5', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '11', y: '12', width: '8', height: '5', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('rect', { x: '11', y: '31', width: '8', height: '5', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default RowsIcon;
