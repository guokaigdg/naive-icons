import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RubberStampIcon = defineComponent({
  name: 'RubberStampIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 31H40V36C40 43 8 43 8 36Z', fill: '#E76F51' }));
      children.push(h('ellipse', { cx: '24', cy: '30', rx: '16', ry: '6', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M16 30Q21 24 17 19C5 2 43 2 31 19Q27 24 32 30Q24 33 16 30Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M20 14Q20 11 24 11', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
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

export default RubberStampIcon;
