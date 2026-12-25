import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScatterChartIcon = defineComponent({
  name: 'ScatterChartIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 9V41H41', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '15', cy: '25', r: '3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '21', cy: '20', r: '3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '16', r: '3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '18', cy: '31', r: '3', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '27', r: '3', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '38', cy: '10', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default ScatterChartIcon;
