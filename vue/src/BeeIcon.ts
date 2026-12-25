import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BeeIcon = defineComponent({
  name: 'BeeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-13 24 24)' }, [
          h('path', { d: 'M22 19C9 18 11 2 19 7Q25 9 22 19Q29 2 35 10Q40 19 22 19Z', fill: '#FAEDCD' }),
          h('ellipse', { cx: '21', cy: '27', rx: '13', ry: '11', fill: '#E9C46A' }),
          h('path', { d: 'M16 18Q20 27 17 37M24 17Q29 27 25 37', fill: 'none', 'stroke-width': sw(4) }),
          h('path', { d: 'M8 27L5 27M34 21L38 16', fill: 'none', 'stroke-width': sw(3) }),
          h('circle', { cx: '34', cy: '26', r: '7', fill: '#264653' }),
          h('circle', { cx: '36', cy: '25', r: '2', fill: '#FAEDCD', stroke: 'none' }),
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

export default BeeIcon;
