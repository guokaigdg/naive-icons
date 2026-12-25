import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const WindmillIcon = defineComponent({
  name: 'WindmillIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 41L18 17H30L35 41Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M20 41V34Q24 28 28 34V41Z', fill: '#264653' }));
      children.push(h('path', { d: 'M6 9L11 5L20 13L15 17ZM42 9L37 5L28 13L33 17ZM6 28L11 32L20 24L15 20ZM42 28L37 32L28 24L33 20Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '18', r: '4', fill: '#E9C46A' }));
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

export default WindmillIcon;
