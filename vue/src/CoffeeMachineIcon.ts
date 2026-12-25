import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CoffeeMachineIcon = defineComponent({
  name: 'CoffeeMachineIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 12Q8 7 14 7H35Q40 7 40 12V18H17V34H40V41H8Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M28 19V23', fill: 'none', 'stroke-width': sw(3.5) }));
      children.push(h('circle', { cx: '34', cy: '12.5', r: '2.3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M14 12.5H21', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M35 26C44 23 43 32 35 32', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M21 25H36Q37 35 29 35Q21 35 21 25Z', fill: '#E76F51', 'stroke-width': sw(2.8) }));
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

export default CoffeeMachineIcon;
