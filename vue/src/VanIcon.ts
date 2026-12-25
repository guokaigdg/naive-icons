import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VanIcon = defineComponent({
  name: 'VanIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 13H32L41 24V35H7Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 17H31L37 24H24Z', fill: '#264653', stroke: 'none' }));
      children.push(h('rect', { x: '11', y: '17', width: '9', height: '8', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M9 29H39', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '14', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '14', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '36', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default VanIcon;
