import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheelchairIcon = defineComponent({
  name: 'WheelchairIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 7H13L16 24H33L38 36H42', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '17', cy: '30', r: '11', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '17', cy: '30', r: '6.6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '17', cy: '30', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '37', r: '4', fill: '#E76F51', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M15 17H28V23', fill: 'none', 'stroke-width': sw(3.5) }));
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

export default WheelchairIcon;
