import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TimesheetIcon = defineComponent({
  name: 'TimesheetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '7', width: '29', height: '34', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M16 13H30', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M15 21H23M15 28H19M15 35H19', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '32', cy: '26', r: '10', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M32 21V27L36 29', fill: 'none', 'stroke-width': sw(3) }));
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

export default TimesheetIcon;
