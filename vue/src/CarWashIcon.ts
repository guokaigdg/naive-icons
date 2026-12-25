import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CarWashIcon = defineComponent({
  name: 'CarWashIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 11V15M19 7V13M29 7V13M37 11V15', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M10 29L15 20H33L38 29Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '7', y: '28', width: '34', height: '11', rx: '4', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '13', cy: '33', r: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '33', r: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M12 39V41M36 39V41', fill: 'none', 'stroke-width': sw(4) }));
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

export default CarWashIcon;
