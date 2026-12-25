import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NoDataIcon = defineComponent({
  name: 'NoDataIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 19L24 14L38 19V36L24 41L10 36Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 26V40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M10 19L24 14L38 19L24 26Z', fill: '#264653', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M10 19L24 26L18 32L5 25ZM38 19L24 26L30 32L43 25Z', fill: '#FAEDCD', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M24 6V9M14 8L16 11M34 8L32 11', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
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

export default NoDataIcon;
