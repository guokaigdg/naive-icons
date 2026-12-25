import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoneyMouthIcon = defineComponent({
  name: 'MoneyMouthIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '18', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M20 15H15Q12 19 17 19Q22 20 19 23H14M17 13V25M34 15H29Q26 19 31 19Q36 20 33 23H28M31 13V25', fill: 'none', 'stroke-width': sw(2) }));
      children.push(h('path', { d: 'M14 27H34Q24 41 14 27Z', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('rect', { x: '19', y: '30', width: '10', height: '11', rx: '2', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M21 34H27M24 32V38', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2) }));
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

export default MoneyMouthIcon;
