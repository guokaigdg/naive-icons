import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PiggyBankIcon = defineComponent({
  name: 'PiggyBankIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '21', cy: '10', r: '5', fill: '#E9C46A', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M9 26Q11 15 28 18L35 14V22L41 25V32L35 34L33 41H27L25 37H18L16 41H10V34Q8 30 9 26Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M9 28Q5 29 5 24Q5 20 8 22M17 22H25', fill: 'none', 'stroke-width': sw(2.7) }));
      children.push(h('circle', { cx: '31', cy: '26', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M37 27H40V30H37Z', fill: '#8B5E3C', stroke: 'none' }));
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

export default PiggyBankIcon;
