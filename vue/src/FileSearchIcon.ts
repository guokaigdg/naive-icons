import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileSearchIcon = defineComponent({
  name: 'FileSearchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 9Q10 6 14 6H28L39 17V39Q39 42 35 42H14Q10 42 10 38Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M28 6V17H39Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M27 32L32 37', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '22', cy: '27', r: '6', fill: '#2A9D8F' }));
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

export default FileSearchIcon;
