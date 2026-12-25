import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LineChartIcon = defineComponent({
  name: 'LineChartIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 8V40H42', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M12 29L20 17L29 24L40 11', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '12', cy: '29', r: '4', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '17', r: '4', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '24', r: '4', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '40', cy: '11', r: '4', fill: '#E76F51', stroke: 'none' }));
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

export default LineChartIcon;
