import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const UsersIcon = defineComponent({
  name: 'UsersIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '30', cy: '16', r: '8', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M20 37Q20 26 31 26Q42 26 42 37Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '19', r: '7', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M6 40C6 23 28 23 28 40Z', fill: '#2A9D8F' }));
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

export default UsersIcon;
