import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const KanbanIcon = defineComponent({
  name: 'KanbanIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '8', width: '36', height: '32', rx: '5', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '11', y: '14', width: '8', height: '18', rx: '3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '21', y: '15', width: '8', height: '11', rx: '3', fill: '#E76F51', stroke: 'none' }));
      children.push(h('rect', { x: '31', y: '14', width: '8', height: '22', rx: '3', fill: '#264653', stroke: 'none' }));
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

export default KanbanIcon;
