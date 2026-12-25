import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TableTennisIcon = defineComponent({
  name: 'TableTennisIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '19', y: '26', width: '11', height: '16', rx: '3', fill: '#8B5E3C', transform: 'rotate(38 24 24)' }));
      children.push(h('circle', { cx: '28', cy: '22', r: '14', fill: '#E76F51' }));
      children.push(h('path', { d: 'M15 28L28 35', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '11', cy: '11', r: '5', fill: '#FAEDCD' }));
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

export default TableTennisIcon;
