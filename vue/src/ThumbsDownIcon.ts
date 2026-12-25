import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThumbsDownIcon = defineComponent({
  name: 'ThumbsDownIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(180 24 24)' }, [
          h('path', { d: 'M12 22Q22 17 22 7C27 3 32 9 29 18H38Q45 19 41 26Q44 31 39 34Q39 40 33 40H23L12 37Z', fill: '#E9C46A' }),
          h('path', { d: 'M35 26H41M34 33H39', fill: 'none', 'stroke-width': sw(2.6) }),
          h('rect', { x: '6', y: '20', width: '9', height: '20', rx: '3', fill: '#2A9D8F' }),
        ]),
      );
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

export default ThumbsDownIcon;
