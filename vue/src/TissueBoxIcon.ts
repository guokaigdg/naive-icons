import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TissueBoxIcon = defineComponent({
  name: 'TissueBoxIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 20H40V39H8Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M18 23L13 11Q20 7 25 11L34 7L30 23Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M15 24H33', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '18', cy: '31', r: '3', fill: '#FAEDCD', stroke: 'none' }));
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

export default TissueBoxIcon;
