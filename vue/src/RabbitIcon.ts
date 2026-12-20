import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RabbitIcon = defineComponent({
  name: 'RabbitIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('ellipse', { cx: '17.6', cy: '13.03', rx: '5.9', ry: '10', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '30.4', cy: '13.03', rx: '5.9', ry: '10', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '17.6', cy: '13.03', rx: '3.3', ry: '7.9', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('ellipse', { cx: '30.4', cy: '13.03', rx: '3.3', ry: '7.9', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('ellipse', { cx: '17.6', cy: '13.94', rx: '1.5', ry: '4.7', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('ellipse', { cx: '30.4', cy: '13.94', rx: '1.5', ry: '4.7', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '30.4', r: '11.89', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '19.43', cy: '28.57', r: '1.46', fill: '#2A2A2A' }));
      children.push(h('circle', { cx: '28.57', cy: '28.57', r: '1.46', fill: '#2A2A2A' }));
      children.push(h('path', { d: 'M22.17 32.23 L25.83 32.23 L24 34.51 Z', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M24 34.51 L24 35.89', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.8) }));
      children.push(h('path', { d: 'M20.34 37.71 Q 24 40 27.66 37.71', stroke: props.color ?? '#2A2A2A', fill: 'none', 'stroke-width': sw(1.8) }));
      children.push(h('path', { d: 'M12.11 30.4 L6.63 28.57', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.5) }));
      children.push(h('path', { d: 'M12.11 34.06 L6.63 34.97', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.5) }));
      children.push(h('path', { d: 'M35.89 30.4 L41.37 28.57', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.5) }));
      children.push(h('path', { d: 'M35.89 34.06 L41.37 34.97', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.5) }));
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

export default RabbitIcon;
