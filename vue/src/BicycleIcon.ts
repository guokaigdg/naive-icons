import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BicycleIcon = defineComponent({
  name: 'BicycleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '13', cy: '33', r: '8', fill: 'none', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '35', cy: '33', r: '8', fill: 'none', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 33 L 20 21 L 31 21', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M20 21 L 26 33 L 13 33', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M26 33 L 35 33 L 31 21', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M31 21 L 33 14 L 38 14', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M20 21 L 19 15 L 24 15', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('circle', { cx: '26', cy: '33', r: '2.5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '13', cy: '33', r: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '33', r: '2', fill: '#2A9D8F', stroke: 'none' }));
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

export default BicycleIcon;
