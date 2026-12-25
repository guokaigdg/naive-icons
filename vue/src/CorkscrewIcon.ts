import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CorkscrewIcon = defineComponent({
  name: 'CorkscrewIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-11 24 24)' }, [
          h('path', { d: 'M24 11V18Q36 20 24 23T24 29T24 35', fill: 'none', 'stroke-width': sw(3) }),
          h('path', { d: 'M11 9Q24 11 37 9Q40 13 37 16Q24 14 11 16Q8 13 11 9Z', fill: '#E76F51' }),
          h('rect', { x: '17', y: '31', width: '14', height: '10.5', rx: '3', fill: '#8B5E3C' }),
          h('path', { d: 'M22 34.5V38', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.6) }),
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

export default CorkscrewIcon;
