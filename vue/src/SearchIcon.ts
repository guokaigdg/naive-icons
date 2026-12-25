import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SearchIcon = defineComponent({
  name: 'SearchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '21', cy: '21', r: '14', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '21', cy: '21', r: '9', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M16 20Q16 16 21 16', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M32 32L41 41', fill: 'none', stroke: '#264653', 'stroke-width': sw(6) }));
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

export default SearchIcon;
