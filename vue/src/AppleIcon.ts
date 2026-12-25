import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AppleIcon = defineComponent({
  name: 'AppleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 15C5 10 4 26 15 39Q19 43 24 39Q30 43 35 37C45 21 39 12 24 15Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 17L20 8', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 13Q25 4 37 7Q35 9 24 13Z', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M14 28Q11 19 19 20', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default AppleIcon;
