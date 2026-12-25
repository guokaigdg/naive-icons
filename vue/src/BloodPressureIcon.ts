import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BloodPressureIcon = defineComponent({
  name: 'BloodPressureIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 25Q13 41 24 41H32Q41 41 39 25', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '6', y: '6', width: '24', height: '26', rx: '5', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '10', y: '10', width: '16', height: '12', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M13 16H15L17 13L20 19L23 16', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '18', cy: '27', r: '2.3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M33 14C33 6 43 6 43 14Q43 21 40 26H36Q33 20 33 14Z', fill: '#2A9D8F' }));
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

export default BloodPressureIcon;
