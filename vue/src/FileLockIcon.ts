import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileLockIcon = defineComponent({
  name: 'FileLockIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 9Q10 6 14 6H28L39 17V39Q39 42 35 42H14Q10 42 10 38Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M28 6V17H39Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M20 29V25Q24 20 28 25V29', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '17', y: '27', width: '17', height: '9', rx: '3', fill: '#E76F51' }));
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

export default FileLockIcon;
