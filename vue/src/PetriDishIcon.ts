import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PetriDishIcon = defineComponent({
  name: 'PetriDishIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-11 24 24)' }, [
          h('path', { d: 'M7.5 21H40.5V27C40.5 42 7.5 42 7.5 27Z', fill: '#2A9D8F' }),
          h('ellipse', { cx: '24', cy: '20', rx: '16.5', ry: '10.5', fill: '#FAEDCD' }),
          h('ellipse', { cx: '17', cy: '19', rx: '4.8', ry: '3.7', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '27', cy: '23', r: '3.8', fill: '#2A9D8F', stroke: 'none' }),
          h('circle', { cx: '32.5', cy: '16.5', r: '2.5', fill: '#588157', stroke: 'none' }),
          h('path', { d: 'M14 33Q18 35 24 35', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
        ]),
      );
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

export default PetriDishIcon;
