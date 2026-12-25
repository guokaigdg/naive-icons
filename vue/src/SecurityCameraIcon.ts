import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SecurityCameraIcon = defineComponent({
  name: 'SecurityCameraIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 8H26M18 8V19', fill: 'none', 'stroke-width': sw(4) }));
      children.push(
        h('g', { transform: 'rotate(22 24 21)' }, [
          h('path', { d: 'M9 17H39V32H17Q9 32 9 24Z', fill: '#264653' }),
          h('ellipse', { cx: '38', cy: '24', rx: '5.5', ry: '8', fill: '#2A9D8F', 'stroke-width': sw(3) }),
          h('ellipse', { cx: '38', cy: '24', rx: '2.3', ry: '4', fill: '#FAEDCD', stroke: 'none' }),
          h('path', { d: 'M6 14H41V18L12 20Z', fill: '#E76F51', 'stroke-width': sw(3) }),
        ]),
      );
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

export default SecurityCameraIcon;
