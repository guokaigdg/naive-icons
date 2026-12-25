import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CastleIcon = defineComponent({
  name: 'CastleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 12H13V18H18V12H22L26 12V18H33V12H41V41H7Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M18 41V32Q24 22 30 32V41Z', fill: '#264653' }));
      children.push(h('circle', { cx: '14', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 12V6H31', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default CastleIcon;
