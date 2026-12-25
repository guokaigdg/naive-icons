import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlagCheckIcon = defineComponent({
  name: 'FlagCheckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 7V42', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M9 10Q17 11 24 8Q32 5 40 9V27Q33 24 25 28Q17 28 9 28Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M18 17L23 21L32 13', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(4) }));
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

export default FlagCheckIcon;
