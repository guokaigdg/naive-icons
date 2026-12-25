import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AvocadoIcon = defineComponent({
  name: 'AvocadoIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(16 24 24)' }, [
          h('path', { d: 'M24 6C32 6 32 13 36 20C44 32 36 42 24 42C12 42 4 32 12 20C16 13 16 6 24 6Z', fill: '#588157' }),
          h('path', { d: 'M24 10C29 10 29 17 33 23C39 33 31 38 24 38C17 38 9 33 15 23C19 17 19 10 24 10Z', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '24', cy: '28', r: '7', fill: '#8B5E3C', stroke: 'none' }),
          h('path', { d: 'M21 26L23 24', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.6) }),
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

export default AvocadoIcon;
