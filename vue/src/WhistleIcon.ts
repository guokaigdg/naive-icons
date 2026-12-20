import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhistleIcon = defineComponent({
  name: 'WhistleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '27', cy: '25', r: '12', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '5', y: '20', width: '12', height: '8', rx: '3', fill: '#264653' }));
      children.push(h('circle', { cx: '27', cy: '23', r: '3.6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '13', r: '3.2', stroke: '#264653', 'stroke-width': sw(2.6) }));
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

export default WhistleIcon;
