import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PeacockIcon = defineComponent({
  name: 'PeacockIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M20 36C6 38 2 28 8 23Q4 12 15 13C17 3 31 3 33 13Q44 12 40 23C47 29 37 39 28 36Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M21 13Q24 9 27 13L24 18ZM11 20Q12 16 16 18L18 24ZM37 20Q36 16 32 18L30 24Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '12', cy: '29', r: '2.4', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '29', r: '2.4', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M24 19L21 15M26 18L28 14', fill: 'none', 'stroke-width': sw(2.4) }));
      children.push(h('path', { d: 'M27 30C40 43 11 47 20 32C25 27 18 19 23 18Q29 16 30 21L27 25Z', fill: '#264653', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M28 20L35 23L28 25Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '25', cy: '21', r: '1.6', fill: '#FFFFFF', stroke: 'none' }));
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

export default PeacockIcon;
