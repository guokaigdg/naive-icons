import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KnifeIcon = defineComponent({
  name: 'KnifeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 35L16 25L23 32L12 42Q5 43 6 35Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M14 24L41 6Q41 22 24 33Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M26 27Q32 23 35 18', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(2.6) }));
      children.push(h('circle', { cx: '12', cy: '35', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default KnifeIcon;
