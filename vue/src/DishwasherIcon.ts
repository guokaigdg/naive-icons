import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DishwasherIcon = defineComponent({
  name: 'DishwasherIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '7', width: '29', height: '34', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M12 17H35', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '31', cy: '12', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M13 25V35H34V25', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M18 24V31M24 23V31M30 25V31', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default DishwasherIcon;
