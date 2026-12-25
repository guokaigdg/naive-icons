import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JuiceIcon = defineComponent({
  name: 'JuiceIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 15H37L33 40H15Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M14 22H34L31 38H17Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 19L30 6H38', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '14', cy: '17', r: '8', fill: '#E76F51' }));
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

export default JuiceIcon;
