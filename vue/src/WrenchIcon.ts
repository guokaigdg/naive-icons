import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WrenchIcon = defineComponent({
  name: 'WrenchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '14', cy: '34', r: '7', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '14', cy: '34', r: '2.8', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M18.5 30.5l11-11', stroke: '#2A9D8F', 'stroke-width': sw(7) }));
      children.push(h('path', { d: 'M41 14A8 8 0 1 1 33 6', stroke: '#2A9D8F', 'stroke-width': sw(5.6) }));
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

export default WrenchIcon;
