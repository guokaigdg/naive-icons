import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BinderClipIcon = defineComponent({
  name: 'BinderClipIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 24L19 17L17 11C16 4 32 4 31 11L29 17L35 24', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M8 21H40L36 35H12Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M6 22H12M36 22H42', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 23L19 28L17 36Q16 42 24 42Q32 42 31 36L29 28L35 23', fill: 'none', 'stroke-width': sw(2.7) }));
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

export default BinderClipIcon;
