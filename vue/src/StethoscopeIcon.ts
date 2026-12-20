import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StethoscopeIcon = defineComponent({
  name: 'StethoscopeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 13 V20 C12 27 18 30 24 30 C30 30 36 27 36 20 V13', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('circle', { cx: '12', cy: '11', r: '2.8', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '11', r: '2.8', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M24 30 V33', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('circle', { cx: '24', cy: '37', r: '6', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '37', r: '2.5', fill: '#FAEDCD', stroke: 'none' }));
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

export default StethoscopeIcon;
