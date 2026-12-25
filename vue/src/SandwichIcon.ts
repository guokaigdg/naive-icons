import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SandwichIcon = defineComponent({
  name: 'SandwichIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8.5 25L39.7 20L42 30Q42 33 39 34L13 39Q9 40 8.5 36Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M10 26L38.3 20L39.8 28.5L10.25 34Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M7 27Q10 30.75 15 27.75T23 26.75T31 25.25T40.8 23', fill: 'none', stroke: '#588157', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M24.28 6.63A2.65 2.65 0 0 1 27.64 6.57L40.99 17.11A2.65 2.65 0 0 1 39.71 21.82L9.01 26.08A2.65 2.65 0 0 1 6.93 21.44Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M19 18.5L23.5 15M27 18L29.5 16', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.8) }));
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

export default SandwichIcon;
