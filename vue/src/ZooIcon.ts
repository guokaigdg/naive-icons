import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ZooIcon = defineComponent({
  name: 'ZooIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 41V23C6 0 42 0 42 23V41H35V24C35 10 13 10 13 24V41Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '25', r: '4.5', fill: '#8B5E3C', 'stroke-width': sw(2.6) }));
      children.push(h('circle', { cx: '32', cy: '25', r: '4.5', fill: '#8B5E3C', 'stroke-width': sw(2.6) }));
      children.push(h('ellipse', { cx: '24', cy: '32', rx: '10', ry: '9', fill: '#8B5E3C', 'stroke-width': sw(2.8) }));
      children.push(h('ellipse', { cx: '24', cy: '35', rx: '5', ry: '4', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '30', r: '1.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '30', r: '1.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '34', rx: '2', ry: '1.6', fill: '#2A2A2A', stroke: 'none' }));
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

export default ZooIcon;
