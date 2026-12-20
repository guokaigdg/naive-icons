import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const PostageStampIcon = defineComponent({
  name: 'PostageStampIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 9 L12 7.2 L15 9 L18 7.2 L21 9 L24 7.2 L27 9 L30 7.2 L33 9 L36 7.2 L39 9 L40.8 12 L39 15 L40.8 18 L39 21 L40.8 24 L39 27 L40.8 30 L39 33 L40.8 36 L39 39 L36 40.8 L33 39 L30 40.8 L27 39 L24 40.8 L21 39 L18 40.8 L15 39 L12 40.8 L9 39 L7.2 36 L9 33 L7.2 30 L9 27 L7.2 24 L9 21 L7.2 18 L9 15 L7.2 12 Z', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '24', cy: '17.5', r: '2.6', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M16 33 L22 23 L28 33 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M25 33 L30 26 L35 33 Z', fill: '#588157' }));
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

export default PostageStampIcon;
