import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SoupIcon = defineComponent({
  name: 'SoupIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 23H42Q41 34 31 37L30 40H18L17 37Q7 34 6 23Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M6 23C6 15 42 15 42 23C42 31 6 31 6 23Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M17 13C12 9 20 9 17 6M28 13C23 9 31 9 28 6', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M15 23H19M27 22H31', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2.7) }));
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

export default SoupIcon;
