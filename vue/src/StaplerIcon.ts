import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StaplerIcon = defineComponent({
  name: 'StaplerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 19H16V33H41V39H7Z', fill: '#264653' }));
      children.push(h('path', { d: 'M12 20L36 14L37 21L13 27Z', fill: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 22Q6 15 13 13L34 8Q40 7 41 15L9 24Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '12', cy: '19', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M31 32H38', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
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

export default StaplerIcon;
