import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MilkIcon = defineComponent({
  name: 'MilkIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 36V22Q11 16 18 13V9H30V13Q37 16 37 22V36Q37 41 32 41H16Q11 41 11 36Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '15', y: '6', width: '18', height: '6', rx: '2', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M13 23Q20 19 26 23Q31 26 35 23V35Q35 39 30 39H17Q13 39 13 35Z', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('path', { d: 'M17 18L20 16', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default MilkIcon;
