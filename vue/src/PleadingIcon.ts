import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PleadingIcon = defineComponent({
  name: 'PleadingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '18', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '20', r: '5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '20', r: '5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '15', cy: '18', r: '2', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '18', r: '2', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('path', { d: 'M20 33Q24 28 28 33', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '15', cy: '28', r: '3', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '28', r: '3', fill: '#F4A6A4', stroke: 'none' }));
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

export default PleadingIcon;
