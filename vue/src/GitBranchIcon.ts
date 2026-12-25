import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GitBranchIcon = defineComponent({
  name: 'GitBranchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 9V38M12 31Q35 31 35 15', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '12', cy: '12', r: '7', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '12', cy: '36', r: '7', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '35', cy: '15', r: '6', fill: '#E76F51' }));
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

export default GitBranchIcon;
