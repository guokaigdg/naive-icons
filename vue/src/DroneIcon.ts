import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DroneIcon = defineComponent({
  name: 'DroneIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 11L36 37M12 37L36 11', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M18 14Q24 12 30 14L31 30Q24 38 17 30Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M21 20H27', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 15L18 7M30 41L42 33M8 31L16 42M32 6L40 17', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '12', cy: '11', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '37', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '12', cy: '37', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '11', r: '2.3', fill: '#2A2A2A', stroke: 'none' }));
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

export default DroneIcon;
