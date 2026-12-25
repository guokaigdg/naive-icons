import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VirusIcon = defineComponent({
  name: 'VirusIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 6V12M24 36V42M6 24H12M36 24H42M11 11L16 16M32 32L37 37M11 37L16 32M32 16L37 11', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '24', cy: '24', r: '13', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '20', cy: '21', r: '3.4', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '26', cy: '30', r: '3.4', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '19', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M24 6h.1M24 42h.1M6 24h.1M42 24h.1M11 11h.1M37 37h.1M11 37h.1M37 11h.1', fill: 'none', 'stroke-width': sw(5.6) }));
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

export default VirusIcon;
