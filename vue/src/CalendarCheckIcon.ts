import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CalendarCheckIcon = defineComponent({
  name: 'CalendarCheckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '10', width: '34', height: '31', rx: '5', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '9', y: '12', width: '30', height: '7', rx: '2', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M16 6V14M32 6V14', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M8 20H40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M16 29L22 35L33 25', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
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

export default CalendarCheckIcon;
