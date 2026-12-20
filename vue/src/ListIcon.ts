import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ListIcon = defineComponent({
  name: 'ListIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '10', cy: '14', r: '3.4', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '10', cy: '24', r: '3.4', fill: '#E76F51' }));
      children.push(h('circle', { cx: '10', cy: '34', r: '3.4', fill: '#E9C46A' }));
      children.push(h('line', { x1: '19', y1: '14', x2: '41', y2: '14', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(4) }));
      children.push(h('line', { x1: '19', y1: '24', x2: '41', y2: '24', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(4) }));
      children.push(h('line', { x1: '19', y1: '34', x2: '41', y2: '34', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(4) }));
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

export default ListIcon;
