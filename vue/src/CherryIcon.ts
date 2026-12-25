import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CherryIcon = defineComponent({
  name: 'CherryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 30Q24 10 32 7L33 30', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M32 8Q23 17 15 7Q27 5 32 8Z', fill: '#588157', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '29', r: '9', fill: '#E76F51' }));
      children.push(h('circle', { cx: '34', cy: '32', r: '8', fill: '#E76F51' }));
      children.push(h('circle', { cx: '11', cy: '27', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '29', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default CherryIcon;
