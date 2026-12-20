import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EarIcon = defineComponent({
  name: 'EarIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13.5 21a12.25 12.25 0 1 1 22.75 6.3a17.5 17.5 0 0 1-3.5 3.5a14 14 0 0 0-3.5 5.25a7.875 7.875 0 0 1-11.9 2.45', 'stroke-width': sw(3.4) }));
      children.push(h('path', { d: 'M20.5 21a5.25 5.25 0 1 1 8.75 3.85', stroke: '#F4A6A4', 'stroke-width': sw(3.4) }));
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

export default EarIcon;
