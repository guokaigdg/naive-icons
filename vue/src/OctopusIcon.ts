import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const OctopusIcon = defineComponent({
  name: 'OctopusIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 24C10 5 37 3 35 24Q36 32 41 24C46 34 36 36 32 32Q36 44 27 40L24 34Q20 44 15 39L16 32Q5 38 6 25Q10 31 13 24Z', fill: '#F4A6A4' }));
      children.push(h('circle', { cx: '19', cy: '21', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '21', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M21 26Q24 29 27 26', fill: 'none', 'stroke-width': sw(2.4) }));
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

export default OctopusIcon;
