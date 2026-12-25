import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SurfboardIcon = defineComponent({
  name: 'SurfboardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(17 24 24)' }, [
          h('path', { d: 'M24 4C38 12 36 30 31 41L24 38L17 41C12 30 10 12 24 4Z', fill: '#FAEDCD' }),
          h('path', { d: 'M17 23L30 17', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }),
          h('path', { d: 'M17 30L32 24', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }),
          h('path', { d: 'M24 10V16M24 31V37', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.6) }),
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

export default SurfboardIcon;
