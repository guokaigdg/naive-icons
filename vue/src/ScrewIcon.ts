import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScrewIcon = defineComponent({
  name: 'ScrewIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'translate(0 2)' }, [
          h('g', { transform: 'rotate(29 24 24)' }, [
          h('rect', { x: '11', y: '7', width: '26', height: '9', rx: '3', fill: '#2A9D8F' }),
          h('path', { d: 'M18 17V34L24 41L30 34V17Z', fill: '#264653' }),
          h('path', { d: 'M19 24L29 21M19 30L29 27M22 35L28 33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
          h('path', { d: 'M24 10V15', fill: 'none', 'stroke-width': sw(3) }),
        ]),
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

export default ScrewIcon;
