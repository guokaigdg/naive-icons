import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RaspberryIcon = defineComponent({
  name: 'RaspberryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 6L30 11L39 10L34 18H14L8 11L19 13Z', fill: '#588157', stroke: 'none' }));
      children.push(h('circle', { cx: '15', cy: '19', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '24', cy: '18', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '33', cy: '19', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '20', cy: '27', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '30', cy: '27', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '24', cy: '35', r: '5', fill: '#E76F51', 'stroke-width': sw(2.5) }));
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

export default RaspberryIcon;
