import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JellyfishIcon = defineComponent({
  name: 'JellyfishIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 23C6 30 19 33 12 38M23 23C17 31 32 34 23 42M34 23C28 29 42 33 35 38', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M6 23C6 0 42 0 42 23Q38 30 31 25Q24 31 17 25Q10 30 6 23Z', fill: '#F4A6A4' }));
      children.push(h('circle', { cx: '18', cy: '20', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '20', r: '2.1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M14 14L18 11', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default JellyfishIcon;
