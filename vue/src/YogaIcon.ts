import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const YogaIcon = defineComponent({
  name: 'YogaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '21', width: '28', height: '16', rx: '3', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '34', cy: '29', rx: '4', ry: '8', fill: '#FAEDCD' }));
      children.push(h('ellipse', { cx: '34', cy: '29', rx: '1.8', ry: '3.5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('rect', { x: '8', y: '9', width: '12', height: '9', rx: '2', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '18', y: '20', width: '4', height: '18', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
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

export default YogaIcon;
