import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BarnIcon = defineComponent({
  name: 'BarnIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 24L17 10L41 16V35L20 41L6 37Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M17 10L32 7L42 20L21 25Z', fill: '#264653' }));
      children.push(h('path', { d: 'M21 24V40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M9 26L16 28V38L9 36Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M25 28L30 27V33L25 34ZM34 26L38 25V31L34 32Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default BarnIcon;
