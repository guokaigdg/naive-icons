import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HikingIcon = defineComponent({
  name: 'HikingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 11 L37 41 M37 11 L11 41', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M11 11 L18 19 M37 11 L30 19', stroke: '#E76F51', 'stroke-width': sw(5), fill: 'none' }));
      children.push(h('circle', { cx: '11', cy: '11', r: '3', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '37', cy: '11', r: '3', fill: '#8B5E3C' }));
      children.push(h('ellipse', { cx: '33.5', cy: '37', rx: '3', ry: '1.5', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('ellipse', { cx: '14.5', cy: '37', rx: '3', ry: '1.5', fill: '#2A9D8F', stroke: 'none' }));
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

export default HikingIcon;
