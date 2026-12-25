import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LocationOffIcon = defineComponent({
  name: 'LocationOffIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 42Q9 29 9 18C9 1 39 1 39 18Q39 29 24 42Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '19', r: '7', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M8 39L40 9', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(6) }));
      children.push(h('path', { d: 'M8 39L40 9', fill: 'none', 'stroke-width': sw(3.5) }));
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

export default LocationOffIcon;
